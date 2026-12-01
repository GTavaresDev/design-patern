# Arquitetura do application

`application` é a interface Next.js. O App Router contém login, dashboard, listagens de usuários e serviços, além da página de acesso negado. Todas as rotas compartilham sidebar e cabeçalho; o formulário de `/login` fica centralizado na área de conteúdo.

| Rota | Dados | Acesso |
| --- | --- | --- |
| `/` | Redireciona para `/dashboard` | — |
| `/login` | Supabase Auth | Público |
| `/dashboard` | Totais de `public.users` e `public.services` | Sessão e `users:read` |
| `/users` | Supabase direto pelo servidor Next.js | Sessão e `users:read` |
| `/services` | `GET /services` da API NestJS | Sessão e `services:read` |
| `/forbidden` | Mensagem de acesso negado | Público |

## Autenticação e autorização

O formulário em `src/app/login` usa `signInWithPassword`. `src/infra/auth/server.ts` cria um cliente Supabase por requisição com cookies; `src/proxy.ts` atualiza a sessão. `requireSession`, em `src/infra/auth/session.ts`, verifica os claims e obtém o token de acesso. As listas e a dashboard usam `await connection()` antes de ler dados de sessão, para renderização por requisição com Cache Components.

`src/infra/composition.ts` concentra a composição dos casos de uso. Para usuários, consulta a função `current_user_has_permission('users:read')` e redireciona para `/forbidden` quando o papel não permite a leitura. Para serviços, envia o token da sessão como `Bearer` à API NestJS. O papel `admin` possui `users:read` e `services:read`; o papel `member` possui `services:read`. Por isso, membros não podem abrir a dashboard atual, que inclui a contagem de usuários.

## Dados e apresentação

- `/users`: componente → `listAllUsers` → caso de uso → repositório Supabase → `public.users`. O repositório valida `id` e `name` antes de devolver os dados.
- `/services`: componente → `listAllServices` → caso de uso → catálogo HTTP → `GET /services` no `server` → `public.services`.
- `/dashboard`: reúne as duas listas para calcular os totais e os envia aos gráficos Recharts. `Card` e `ChartContainer` ficam em `src/components/ui`.

As páginas usam `Suspense` e um esqueleto de carregamento. Erros de acesso a dados são traduzidos para `DataAccessError` nas implementações de infraestrutura. Os componentes não acessam clientes externos diretamente.

## Configuração

`.env` da raiz contém `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_PROJECT_REF` e `SERVICES_API_URL`. `SERVICES_API_URL` aponta para a API NestJS, normalmente `http://localhost:4000`. O cliente Supabase que consulta dados fica no servidor Next.js; a chave publicável não dá privilégios administrativos. As migrations são gerenciadas por `server/supabase`, conforme [a documentação de migrações](supabase-migrations.md).
