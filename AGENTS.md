# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), feito para o [curso.dev](https://curso.dev) com o uso de agentes de IA.

## Stack

- Next.js 16 com App Router
- React 19
- JavaScript

## Comandos

- `docker compose up -d --wait`: sobe o Postgres local (credenciais em `.env.development`)
- `docker compose down`: desliga o Postgres local, mantendo os dados
- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: inicia o servidor de produção
- `npm test`: sobe o Postgres local, gera o build, sobe o servidor em uma porta livre, roda os testes com Vitest e desliga o servidor (o banco continua rodando)

## Testes

- Toda rota precisa de um teste E2E, que faz requisições HTTP ao servidor de verdade e usa o banco de verdade, sem mocks.
- Os testes ficam em `tests/`, seguindo o caminho da rota: `/api/v1/status` é testada em `tests/api/v1/status.test.js`.
