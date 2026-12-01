# Banco de dados por comandos

Execute na raiz `design-patern`. `server/supabase` é a fonte das migrations e do seed SQL.

```bash
# Criar uma migration; depois edite o SQL gerado em server/supabase/migrations/
npm run db:new -- nome_da_mudanca

# Ver o que seria aplicado, sem alterar o banco
npm run db:plan

# Aplicar migrations, popular serviços e contas Auth, e listar o histórico
npm run db:sync

# Executar novamente apenas o seed de serviços
npm run db:seed

# Consultar migrations locais e remotas
npm run db:status
```

`db:sync` usa `--include-all` para considerar migrations locais ausentes no histórico remoto, inclusive versões criadas antes da última aplicada. `--include-seed` executa o seed SQL quando o Supabase detecta alteração. Em seguida, `db:sync` executa o seed das contas Auth e atribui seus papéis. `db:seed` executa apenas o SQL de serviços. O seed de serviços usa `ON CONFLICT`, então pode ser repetido sem duplicar os cinco serviços. Confirme o projeto de produção mostrado pela CLI antes de aceitar a operação.

Mudanças de esquema precisam ser escritas em uma nova migration SQL. Alterar apenas o código TypeScript ou o seed não cria uma migration automaticamente. `20261201215217_new-migration.sql` já foi aplicada vazia; deixe-a como histórico e faça alterações futuras em uma migration nova.

`20261201220136_sync_auth_users.sql` vincula `public.users` a `auth.users`, importa as contas existentes e sincroniza novos cadastros e mudanças de nome. O nome exibido usa `full_name`, depois `name`, depois a parte do email antes de `@`. O ID numérico atual de `public.users` continua disponível para a aplicação. Essa migration já foi aplicada; novas alterações devem ser escritas em outro arquivo.

O seed das contas do Supabase Auth também pode ser executado isoladamente com `npm run db:seed:auth`. Ele usa `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_MEMBER_EMAIL` e `SEED_MEMBER_PASSWORD` do `.env` da raiz. A chave administrativa é obtida temporariamente pelo Supabase CLI autenticado; `SUPABASE_SECRET_KEY` continua sendo aceito como alternativa. O script não grava a chave em arquivo. Ele cria as contas se ainda não existirem e atribui os papéis `admin` e `member`. O SQL temporário de atribuição de papéis é apagado após o comando.
