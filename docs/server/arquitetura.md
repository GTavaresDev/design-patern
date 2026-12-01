# Arquitetura do server

`server` é a API NestJS. `GET /` é uma rota pública de status. `GET /services` lista os serviços e `GET /services/:id` mantém a resposta demonstrativa atual de `FindOneServiceUseCase`.

As rotas de serviços exigem token `Bearer` de uma sessão Supabase e a permissão `services:read`. `AuthenticationGuard` valida o token e identifica o usuário; `AuthorizationGuard` chama `current_user_has_permission` com a identidade dessa sessão. Falhas de autenticação retornam 401 e falta de permissão retorna 403.

O fluxo de listagem é `ServicesController` → `FindAllServicesUseCase` → contrato `ServicesReader` → `ServicesRepository` → Supabase. O repositório é criado por requisição e usa o token recebido para consultar `public.services`, preservando as políticas RLS do usuário. Erros de infraestrutura são traduzidos para `ServiceDataAccessError`.

`server/supabase/migrations` é a fonte de migrations de ambas as aplicações. Ali estão as tabelas `public.users` e `public.services`, as políticas RLS, o RBAC em `app_private` e a sincronização de `auth.users` com `public.users`. `server/supabase/seed.sql` popula os serviços. `scripts/seed-auth.mjs` cria as contas administrativas e de membro configuradas no `.env` e atribui os papéis.

`.env` da raiz precisa de `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` para a API. O seed Auth também usa `SUPABASE_PROJECT_REF`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_MEMBER_EMAIL` e `SEED_MEMBER_PASSWORD`. O script obtém uma chave administrativa temporariamente pelo Supabase CLI autenticado, ou usa `SUPABASE_SECRET_KEY` quando fornecida. Consulte [os comandos do banco](supabase-migrations.md).
