# Regras de código

## Nomes de arquivos

- Arquivos de casos de uso devem terminar em `.use-case.ts` (por exemplo, `list-services.use-case.ts`).
- Arquivos de componentes devem terminar em `.component.tsx` (por exemplo, `user-list.component.tsx`). Use `.component.ts` quando o componente não contiver JSX.
- Preserve os nomes exigidos pelo Next.js App Router, como `page.tsx`, `layout.tsx`, `loading.tsx` e `error.tsx`.
- Preserve os nomes dos componentes instalados pelo shadcn/ui, como `skeleton.tsx` e `spinner.tsx`; esses arquivos seguem a convenção da biblioteca.
- Mantenha os arquivos de infraestrutura em suas pastas existentes, como `src/infra/api` e `src/infra/database`. Não mude a arquitetura ao renomear arquivos.

## Nomes de funções e variáveis

- Use nomes claros que digam o que a função ou variável faz ou contém. Prefira `listAllServices` e `listAllUsers` a nomes genéricos como `list`, `data` ou `items` quando o contexto não for suficiente.
- Em funções assíncronas, nomeie o retorno de acordo com o dado recebido: `services`, `users`, `serviceResponse`.
- Mantenha a mesma terminologia entre o caso de uso, a implementação e a tela.
- Componha casos de uso em `src/infra/composition.ts`. Componentes de apresentação não devem importar repositórios ou clientes concretos.

## Condicionais

- Nunca use operador ternário (`condição ? valorA : valorB`).
- Use `if` para escolher valores ou fluxos. Na renderização JSX, use condições explícitas sem ternário.
