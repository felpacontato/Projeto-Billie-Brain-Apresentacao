# Estudo de caso - Billie Brain

## Contexto

Assistente de engenharia com chat, Billie Studio, usage, wallet, billing, connectors e backend local FastAPI.

## Problema resolvido

O projeto organiza um fluxo real de produto, com camadas de interface, dados, backend/integrações e operação. O objetivo não foi apenas criar uma tela bonita, mas conectar o produto a fluxos funcionais, estados reais e uma arquitetura evolutiva.

## Minha atuação

- Organização de monorepo com frontend principal e backend local.
- Implementação/auditoria de app protegido, chat, Billie Studio, settings e billing.
- Validação de Supabase Auth, Edge Function, streaming, usage, wallet e rotas protegidas.
- Separação clara entre recurso pronto, recurso pendente e integração externa.

## Fluxo principal

- Usuário entra na área protegida via Supabase Auth.
- Chat cria conversa, envia mensagem e consome função de IA/streaming.
- Usage e wallet registram consumo, custo e histórico.
- Billie Studio permite preview/snapshot local sem prometer edição real de código quando não há backend conectado.

## Decisões técnicas relevantes

- Ferramenta de IA com foco em engenharia e produtividade dev.
- Backend local FastAPI com diagnósticos, memória/RAG, tasks e model routing.
- Produto com preocupação explícita de transparência sobre recursos pendentes.

## Como eu explicaria em entrevista

"Billie Brain é um projeto autoral onde trabalhei conectando produto, frontend, backend, integrações e validação. O código real fica privado por segurança, mas este repositório documenta a arquitetura, decisões técnicas, fluxos principais e pontos que eu consigo explicar em profundidade."
