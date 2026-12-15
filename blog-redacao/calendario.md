# Calendário editorial — Blog S.E.R. Cliente

Ritmo sugerido para o lançamento: **2 artigos por semana** + curadoria semanal de notícias.
Recomendação: lançar o blog já com **6–8 artigos publicados** (pilares + o comparativo B1), para a página não nascer vazia.

## Lote de lançamento (proposta inicial — o editor-chefe ajusta)

| Ordem | Pauta | Por quê |
|---|---|---|
| 1 | B1 — Melhores softwares de ouvidoria em 2027 | Maior intenção de compra e principal alvo de citação por IA |
| 2 | P1 — Ouvidoria: guia completo | Pilar do cluster principal |
| 3 | L1 — 10 métricas de CX que todo board quer ver | Pedido da cliente; forte para LinkedIn |
| 4 | P3 — Ouvidoria em saúde | Pilar do segmento com LP mais madura |
| 5 | C4 — Como fazer um relatório de ouvidoria | Alimenta a isca I1 |
| 6 | B2 — Sistema de ouvidoria hospitalar: 7 critérios | Fundo de funil saúde |
| 7 | D1 — Reclamação é consultoria gratuita | Manifesto, autoridade da Daniela |
| 8 | B3 — Planilha, helpdesk ou plataforma? | Fundo de funil geral |

## Semanas

| Semana | Artigo | Slug | Status | Responsável atual |
|---|---|---|---|---|
| Lançamento | Melhores softwares de ouvidoria em 2027 | software-de-ouvidoria | revisado — aguarda cliente | Cliente (validar concorrentes e autoria) → editor-chefe |
| Lançamento | Ouvidoria: o que é e como estruturar (P1) | ouvidoria | pronto | Cliente (aprovar) |
| Lançamento | 10 métricas de CX que todo board quer ver (L1) | metricas-de-cx | pronto | Cliente (aprovar) |
| Lançamento | Ouvidoria hospitalar e em saúde (P3) | ouvidoria-em-saude | pronto | Cliente (aprovar) |
| Lançamento | Como fazer um relatório de ouvidoria (C4) | relatorio-de-ouvidoria | pronto | Cliente (aprovar) |
| Lançamento | Sistema de ouvidoria hospitalar: 7 critérios (B2) | sistema-de-ouvidoria-hospitalar | pronto | Cliente (aprovar; imagem feedback.png) |

## Business cases BC1–BC6: proposta de publicação (editor-chefe, 2026-12-14)

Nenhum dos 6 está `pronto`. Cinco aguardam só a Daniela; o BC5 está bloqueado pelo jurídico. As datas valem se as condições abaixo forem cumpridas. Se não forem, o artigo passa para a próxima data livre, sem furar dependência.

**Condições gerais (valem para todas as datas):**
1. **Lote de lançamento no ar antes do primeiro BC.** Os 6 BCs linkam P1 (`ouvidoria`), L1 (`metricas-de-cx`), C4 (`relatorio-de-ouvidoria`) e P3 (`ouvidoria-em-saude`); o BC3 linka também o B2. Hoje todos estão como `rascunho` em `content/blog/`.
2. **B1 (`software-de-ouvidoria`) no ar antes do BC1, do BC5 e do BC6**, que linkam esse artigo. O B1 ainda aguarda a cliente validar concorrentes e autoria. Se não sair a tempo, o redator troca o link pelo da home antes da publicação.
3. **Daniela valida as citações até 16/12.** Se não validar, cada frase sai e, no BC1, BC2 e BC6 (assinados por ela), a autoria passa a "Equipe S.E.R. Cliente" no artigo e no schema.
4. **`datePublished` no schema = data real de publicação** (igual a `publicado_em`). Nos BCs 1, 5 e 6 hoje está fixo em 2026-12-14 e precisa ser trocado.

| Semana | Data alvo | Artigo | Slug | Tipo | Funil | Segmento | Status | Responsável atual | Dependências |
|---|---|---|---|---|---|---|---|---|---|
| 14–18/12 | qui 17/12/2026 | BC3: Reclamação de paciente ajuda a prever processo (Vanderbilt) | ouvidoria-hospitalar-gestao-de-risco | estudo de caso | MoFu | saúde | revisado — aguardando Daniela | Daniela (1 citação) → editor-chefe | P3, B2, L1, C4 no ar |
| 14–18/12 | qui 17/12/2026 | BC6: Mais manifestações, mesma equipe, prazo menor (UFMG) | ouvidoria-universitaria-ufmg | estudo de caso | MoFu | universidades | revisado — aguardando Daniela | Daniela (1 citação) → editor-chefe | P1, L1, C4, B1 no ar. Precisa sair antes do BC4 |
| 21–25/12 | ter 22/12/2026 | BC2: Gol e os dados da ANAC | reclamacoes-companhias-aereas-anac | estudo de caso | MoFu | aviação | revisado — aguardando Daniela | Daniela (2 citações) → editor-chefe | Mesmo dia do BC4, porque os dois se linkam |
| 21–25/12 | ter 22/12/2026 | BC4: Benchmarks de ouvidoria e SAC no Brasil em 2026 | benchmarks-ouvidoria-sac-2026 | comparativo de dados | MoFu | geral | revisado — aguardando Daniela | Daniela (2 citações) → editor-chefe | BC6 no ar; BC2 no mesmo dia. Tem "2026" no título: não pode passar de dezembro sem atualizar o título |
| 04–08/01 | ter 05/01/2027 | BC1: IA no atendimento ao cliente: 6 casos reais | ia-no-atendimento-casos-reais | listicle de cases | ToFu/MoFu | geral | revisado — aguardando Daniela | Daniela (2 citações) → editor-chefe | P1, L1, C4, P3, B1 no ar. É atemporal: fica para a volta do recesso, quando o LinkedIn rende mais |
| a definir | ≥ 5 dias úteis após o parecer (não antes de qui 14/01/2027) | BC5: Gestão de crise no atendimento (Enel e Southwest) | crise-no-atendimento | análise de crise | ToFu/MoFu | serviços regulados | revisado — BLOQUEADO (jurídico) | Jurídico (parecer + status das multas) → Daniela → editor-chefe | Parecer registrado em `revisao.md`; P1, L1, C4, B1 no ar; nenhum post de `distribuicao.md` sai antes do artigo |

Por que essa ordem:
- **BC3 e BC6 abrem** porque dependem só do lote de lançamento e têm 1 citação cada. O BC6 também precisa estar no ar antes do BC4.
- **BC2 e BC4 saem juntos** por causa do link circular (BC2 l. 158 → BC4; BC4 l. 117 → BC2). O BC4 traz "2026" no título e perde força em janeiro.
- **BC1 vai para janeiro** para manter o ritmo de 2 artigos por semana e não cair no recesso.
- **BC5 fica sem data** até o parecer jurídico. A distribuição dele também depende do parecer.

Na publicação de cada um, a cópia vai para `content/blog/<slug>.md` com `status: publicado` (sem `[CITAÇÃO A VALIDAR...]`, sem comentários `NOTA` e com `datePublished` preenchido). Antes de publicar, gerar a prévia com `node blog-src/build.mjs --out <pasta> --drafts`.
