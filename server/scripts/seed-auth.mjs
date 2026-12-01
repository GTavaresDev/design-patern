import { createClient } from '@supabase/supabase-js';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)) });

const required = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Variável ausente: ${name}`);
  return value;
};

const url = required('SUPABASE_URL');
const projectRef = required('SUPABASE_PROJECT_REF');
if (new URL(url).hostname !== `${projectRef}.supabase.co`) {
  throw new Error('SUPABASE_URL não corresponde a SUPABASE_PROJECT_REF');
}

const accounts = [
  { role: 'admin', email: required('SEED_ADMIN_EMAIL'), password: required('SEED_ADMIN_PASSWORD') },
  { role: 'member', email: required('SEED_MEMBER_EMAIL'), password: required('SEED_MEMBER_PASSWORD') },
];

if (accounts[0].email.toLowerCase() === accounts[1].email.toLowerCase()) {
  throw new Error('Admin e member precisam de e-mails distintos');
}

function secretKeyFromCli() {
  const result = spawnSync('supabase', [
    'projects', 'api-keys', `--remote=${projectRef}`, '--reveal', '--output', 'json',
  ], {
    encoding: 'utf8',
    env: { ...process.env, SUPABASE_TELEMETRY_DISABLED: '1', SUPABASE_NO_UPDATE_NOTIFIER: '1' },
  });
  if (result.status !== 0) throw new Error('Falha ao obter a chave administrativa pelo Supabase CLI. Verifique o login e as permissões da conta.');

  let parsed;
  try {
    parsed = JSON.parse(result.stdout);
  } catch {
    throw new Error('Resposta inesperada do Supabase CLI ao listar chaves.');
  }
  const entries = Array.isArray(parsed) ? parsed : (parsed.api_keys ?? parsed.keys ?? parsed.data ?? []);
  const keys = Array.isArray(entries) ? entries : Object.values(entries);
  const item = keys.find((entry) =>
    entry && typeof entry === 'object' &&
    (entry.name === 'service_role' || entry.name === 'default' && entry.type === 'secret')
  );
  const key = item?.api_key ?? item?.key ?? item?.value;
  if (typeof key !== 'string' || (!key.startsWith('sb_secret_') && !key.startsWith('eyJ'))) {
    throw new Error('Nenhuma chave administrativa foi encontrada no projeto vinculado.');
  }
  return key;
}

const auth = createClient(url, process.env.SUPABASE_SECRET_KEY || secretKeyFromCli(), {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function findExistingUser(email) {
  for (let page = 1; ; page += 1) {
    const { data, error } = await auth.auth.admin.listUsers({ page, perPage: 100 });
    if (error) throw new Error('Falha ao consultar usuários do Auth', { cause: error });
    const user = data.users.find((item) => item.email?.toLowerCase() === email.toLowerCase());
    if (user) return user;
    if (data.users.length < 100) return null;
  }
}

async function ensureAuthUser(account) {
  const existing = await findExistingUser(account.email);
  if (existing) return existing.id;
  const { data, error } = await auth.auth.admin.createUser({
    email: account.email,
    password: account.password,
    email_confirm: true,
  });
  if (error || !data.user) {
    const detail = [error?.code, error?.status, error?.message].filter(Boolean).join(' | ');
    throw new Error(`Falha ao criar usuário ${account.role}: ${detail || 'resposta sem usuário'}`);
  }
  return data.user.id;
}

async function run() {
  const assignments = [];
  for (const account of accounts) assignments.push({ role: account.role, userId: await ensureAuthUser(account) });
  for (const { userId } of assignments) {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)) {
      throw new Error('ID de usuário inválido retornado pelo Supabase Auth');
    }
  }

  const values = assignments.map(({ role, userId }) => `('${userId}'::uuid, '${role}')`).join(', ');
  const sql = `begin;
do $$
begin
  if exists (
    select 1 from app_private.user_roles r
    join (values ${values}) as expected(user_id, role_name) on expected.user_id = r.user_id
    where r.role_name <> expected.role_name
  ) then
    raise exception 'Papel existente difere do seed; nenhuma alteração automática será feita';
  end if;
end;
$$;
insert into app_private.user_roles (user_id, role_name)
values ${values}
on conflict (user_id) do nothing;
commit;`;
  const directory = mkdtempSync(join(tmpdir(), 'design-patern-auth-seed-'));
  try {
    const file = join(directory, 'assign-roles.sql');
    writeFileSync(file, sql, { mode: 0o600 });
    const result = spawnSync('supabase', ['db', 'query', '--remote', '--file', file], {
      stdio: 'inherit',
      env: { ...process.env, SUPABASE_TELEMETRY_DISABLED: '1', SUPABASE_NO_UPDATE_NOTIFIER: '1' },
    });
    if (result.status !== 0) throw new Error('Falha ao atribuir papéis no banco remoto');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
  console.log('Seed de autenticação concluído: admin e member configurados.');
}

run().catch((error) => {
  console.error('Seed de autenticação falhou:', error.message);
  process.exitCode = 1;
});
