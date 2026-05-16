# Arquitetura - Billie Brain

Este arquivo descreve a arquitetura em nível de entrevista. O código-fonte real do produto é privado.

## Visão de alto nível

```mermaid
flowchart LR
  U[Usuário] --> UI[Frontend]
  UI --> API[APIs / Backend]
  API --> DB[(Banco de dados)]
  API --> EXT[Serviços externos]
  EXT --> API
  API --> UI
```

## Camadas

| Camada | Papel |
|---|---|
| Frontend | Experiência do usuário, navegação, estados de loading/erro e chamadas de API. |
| Backend/APIs | Regras de negócio, validação de payloads, integração com banco e serviços externos. |
| Dados | Persistência de usuários, entidades do produto, histórico, jobs e configurações. |
| Integrações | Autenticação, pagamentos, IA, automações, webhooks ou provedores específicos do produto. |
| QA/Operação | Build, lint, typecheck, Playwright, logs, health checks e validação manual. |

## Stack citada

`React 19` `TypeScript` `Vite` `TanStack Router/Start` `Supabase` `FastAPI` `SQLModel` `Qdrant/Chroma` `OpenHands` `Playwright`

## Observação para recrutadores

Este repositório é uma versão pública de apresentação. Ele não contém código proprietário, segredos, variáveis de ambiente, chaves, dados reais de usuários ou workflows privados.
