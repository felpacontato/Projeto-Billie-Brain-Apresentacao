# Billie Brain

> Assistente de engenharia com chat, Billie Studio, usage, wallet, billing, connectors e backend local FastAPI.

[![Portfolio](https://img.shields.io/badge/portfolio-online-0f766e)](https://www.portfolio.felpamusic.com.br)
[![Live](https://img.shields.io/badge/produto-online-2563eb)](https://www.billie-brain.felpamusic.com.br)
[![Code](https://img.shields.io/badge/source-private-111827)](#codigo-fonte)

## Sobre este repositório

Este é um **repositório público de apresentação para recrutadores**.  
O código-fonte oficial do projeto é privado para proteger arquitetura, integrações, segredos, dados e decisões proprietárias.

## Resumo

| Campo | Informação |
|---|---|
| Projeto | Billie Brain |
| Categoria | AI Dev Tool |
| Status | Produto publicado com arquitetura web + backend local |
| Produto publicado | https://www.billie-brain.felpamusic.com.br |
| Autor | Felipe Fernandes Prates |

## Stack e ferramentas

`React 19` `TypeScript` `Vite` `TanStack Router/Start` `Supabase` `FastAPI` `SQLModel` `Qdrant/Chroma` `OpenHands` `Playwright`

## Minha atuação

- Organização de monorepo com frontend principal e backend local.
- Implementação/auditoria de app protegido, chat, Billie Studio, settings e billing.
- Validação de Supabase Auth, Edge Function, streaming, usage, wallet e rotas protegidas.
- Separação clara entre recurso pronto, recurso pendente e integração externa.

## Fluxo principal do produto

- Usuário entra na área protegida via Supabase Auth.
- Chat cria conversa, envia mensagem e consome função de IA/streaming.
- Usage e wallet registram consumo, custo e histórico.
- Billie Studio permite preview/snapshot local sem prometer edição real de código quando não há backend conectado.

## Destaques técnicos

- Ferramenta de IA com foco em engenharia e produtividade dev.
- Backend local FastAPI com diagnósticos, memória/RAG, tasks e model routing.
- Produto com preocupação explícita de transparência sobre recursos pendentes.

## Documentação neste repo

- [Estudo de caso](./docs/CASE-STUDY.md)
- [Arquitetura](./docs/ARCHITECTURE.md)
- [Notas para entrevista](./docs/INTERVIEW-NOTES.md)
- [Segurança e privacidade](./docs/SECURITY-AND-PRIVACY.md)
- [Evidências públicas](./docs/PUBLIC-EVIDENCE.md)

## Código-fonte

O código-fonte real não está neste repositório. Ele é mantido privado por segurança e organização profissional.

## Contato

- Portfolio: https://www.portfolio.felpamusic.com.br
- GitHub: https://github.com/felpacontato
- Produto: https://www.billie-brain.felpamusic.com.br

## Exemplo de código

[Veja um exemplo independente em `examples/sse-frame.ts`](./examples/sse-frame.ts). Ele ilustra um conceito técnico do domínio; não é uma cópia do código de produção. O repositório oficial, as integrações e as configurações privadas não são publicados aqui.
