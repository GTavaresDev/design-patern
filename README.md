# GTDS

Sistema com interface Next.js, API NestJS e banco Supabase. A interface oferece login, dashboard, catálogo de serviços e lista de usuários. Este é o único README do workspace; os detalhes de cada parte ficam em `docs/`.

![Legenda](legenda.png)
![Arquitetura](arquitetura.png)

## Estrutura

| Caminho            | Responsabilidade                                                 |
| ------------------ | ---------------------------------------------------------------- |
| `application/`     | Interface Next.js, autenticação por cookies e gráficos Recharts. |
| `server/`          | API NestJS, autorização e acesso a serviços.                     |
| `server/supabase/` | Fonte única das migrations e do seed SQL.                        |
| `docs/`            | Arquitetura e instruções detalhadas.                             |

O workspace npm é definido na raiz e usa Turbo para iniciar os dois projetos. O Next.js roda em `http://localhost:3000`; a API NestJS usa a porta `4000`.

## Instalação e desenvolvimento

Requisitos: Node.js compatível com Next.js 16 e NestJS 12, npm e Supabase CLI para operações remotas de banco. O projeto declara `npm@11.13.0` como gerenciador de pacotes.

```bash
npm install
npm run dev
```

`npm run dev` inicia `application` e `server` juntos. Também há `npm run build` e `npm run lint` na raiz. Para executar um projeto isolado, use `npm run dev --workspace application` ou `npm run dev --workspace server`.

## Variáveis de ambiente

O único arquivo de variáveis é `.env` na raiz do workspace, ignorado pelo Git. Next.js, NestJS e o seed Auth leem esse mesmo arquivo. Não inclua chaves secretas ou senhas no código ou no README.

| Uso | Variáveis em `.env` |
| --- | --- |
| Compartilhadas | `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_PROJECT_REF` |
| Interface | `SERVICES_API_URL` |
| Seed Auth | `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_MEMBER_EMAIL`, `SEED_MEMBER_PASSWORD` |

`SERVICES_API_URL` normalmente aponta para `http://localhost:4000`. Para o seed Auth, faça login no Supabase CLI com acesso ao projeto vinculado ao `server`. O script obtém a chave administrativa temporariamente pelo CLI; `SUPABASE_SECRET_KEY` pode ser usada como alternativa. A chave administrativa nunca deve ir para o `application`.

## Rotas e acesso

| Rota         | Comportamento                                                     |
| ------------ | ----------------------------------------------------------------- |
| `/`          | Redireciona para `/dashboard`.                                    |
| `/login`     | Autentica com Supabase Auth.                                      |
| `/dashboard` | Mostra totais reais de usuários e serviços em cartões e gráficos. |
| `/users`     | Lista `public.users` diretamente pelo Next.js.                    |
| `/services`  | Lista serviços consultando `GET /services` da API NestJS.         |
| `/forbidden` | Informa falta de permissão.                                       |

O papel `admin` possui `users:read` e `services:read`. O papel `member` possui `services:read`. A dashboard atual precisa de `users:read`, porque mostra a contagem de usuários. A API exige token `Bearer` e `services:read` nas rotas de serviços; `GET /` é público para status. O Next.js verifica a sessão por requisição e usa RLS nas consultas diretas ao Supabase.

## Banco de dados

`server/supabase/migrations` é a fonte de mudanças no banco para ambos os projetos. A pasta `application/supabase` contém cópias históricas e não deve receber novas migrations. O projeto remoto vinculado ao `server` é de produção; confira sempre a linha `Target:` exibida pelo CLI antes de confirmar uma operação.

```bash
# Cria o arquivo; escreva o SQL nele antes de sincronizar
npm run db:new -- nome_descritivo

# Mostra migrations e seed pendentes sem alterar o banco
npm run db:plan

# Aplica migrations, sincroniza serviços, cria contas Auth do .env da raiz e lista o histórico
npm run db:sync

# Executa novamente apenas o seed SQL de serviços
npm run db:seed

# Cria ou confere apenas as contas Auth e seus papéis
npm run db:seed:auth

# Compara o histórico local e remoto
npm run db:status
```

O esquema inclui `public.users`, `public.services`, RLS e permissões em `app_private`. Uma migration vincula `public.users.auth_user_id` a `auth.users`, importa contas existentes e sincroniza novos cadastros e mudanças de nome. O seed SQL de serviços pode ser repetido; o seed Auth reaproveita contas existentes e não troca senhas já criadas. Editar TypeScript ou executar `db:new` sem escrever SQL não modifica o esquema. Veja [o procedimento detalhado](docs/server/supabase-migrations.md).

## Arquitetura

`/users` segue `application` → Supabase. `/services` segue `application` → API NestJS → Supabase. Os componentes chamam casos de uso pela composição de infraestrutura; a API injeta um repositório que usa o token da requisição. A dashboard combina as duas listas e usa componentes de `application/src/components/ui` com gráficos Recharts.

- [Arquitetura da interface](docs/application/arquitetura.md)
- [Supabase na interface](docs/application/supabase-migrations.md)
- [Regras de código da interface](docs/application/reagras-de-codigo.md)
- [Arquitetura da API](docs/server/arquitetura.md)
- [Migrations e seeds](docs/server/supabase-migrations.md)

## Verificação e observabilidade

```bash
npm run build
npm run lint
npm run test --workspace application
npm run test --workspace server
npm run test:e2e --workspace server
```

O `server` integra NestJS Observe por `ObserveModule`. Para conectar uma instância, configure `OBSERVE_APP_KEY` e `OBSERVE_APP_SECRET` no ambiente do servidor; essas variáveis são opcionais para a configuração local básica.
