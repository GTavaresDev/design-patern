# Supabase no application

O `application` usa Supabase Auth para login e consulta `public.users` diretamente com a sessão do usuário. A listagem de serviços passa pela API NestJS. A pasta `application/supabase` contém cópias históricas de migrations e uma configuração local do CLI, mas **não é a fonte de novas alterações do banco**.

Todas as novas migrations, inclusive as que afetam `public.users`, devem ser criadas em `server/supabase/migrations`. O seed SQL de serviços também fica em `server/supabase/seed.sql`. Os comandos da raiz encaminham a execução para o workspace `server`:

```bash
npm run db:new -- nome_da_mudanca
# Edite o SQL gerado antes de continuar.
npm run db:plan
npm run db:sync
npm run db:status
```

`db:sync` aplica migrations e o seed SQL pendentes, cria as contas Auth configuradas no `.env` da raiz quando necessário e atribui seus papéis. O alvo é o projeto Supabase vinculado à pasta `server`; confira a linha `Target:` da CLI. Não crie novas migrations em `application/supabase`, porque as duas pastas compartilham o mesmo histórico remoto e isso pode gerar versões divergentes.

A migration `20261201220136_sync_auth_users.sql` acrescentou `auth_user_id` à tabela pública, importou contas existentes de `auth.users` e instalou um trigger para sincronizar novos cadastros e alterações de nome. O seed de autenticação é separado do seed SQL: `npm run db:seed:auth` pode ser executado isoladamente. Consulte [o fluxo completo do banco](../server/supabase-migrations.md).
