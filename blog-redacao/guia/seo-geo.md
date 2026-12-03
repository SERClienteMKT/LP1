# Padrões de SEO e GEO — Blog S.E.R. Cliente

## 1. Tipos de conteúdo (mix editorial)

| Tipo | Objetivo | Exemplo | Peso no calendário |
|---|---|---|---|
| **Pilar** (guia definitivo, 2.500–4.000 palavras) | SEO de cabeça + autoridade + GEO | "Ouvidoria: o guia completo para 2027" | 1 por mês |
| **Comparativo / lista de ferramentas** (fundo de funil) | Lead + ser citada pela IA em "melhor software de…" | "Melhores softwares de ouvidoria em 2027" | 1 por mês |
| **Cluster / how-to** (1.200–2.000 palavras) | Cauda longa, link para o pilar | "Como calcular o CES", "Como montar um relatório de ouvidoria" | 2 por mês |
| **Listicle de alto compartilhamento** | Awareness + LinkedIn | "10 métricas de CX que a diretoria quer ver" | 1 por mês |
| **Notícia comentada / tendência** (600–1.000 palavras, rápido) | Pegar onda, Google Discover, LinkedIn | reação a dado do Procon, Reclame Aqui, nova regra da ANS | conforme curadoria |
| **Dado proprietário / estudo** | Link building, imprensa, citação por IA | "Índice S.E.R. de manifestações" (com dados anonimizados e autorizados) | 1 por trimestre |
| **Isca de lead** (template, planilha, checklist, e-book) | Captura de lead | "Modelo de relatório de ouvidoria para acreditação" | 1 por trimestre |

Funil: **ToFu** (o que é, tendências) → **MoFu** (como fazer, métricas, regulação) → **BoFu** (comparativos, critérios de escolha, alternativa à planilha). Meta inicial: 40% ToFu, 35% MoFu, 25% BoFu.

## 2. Pilares temáticos (clusters)

1. **Ouvidoria** — o que é, como estruturar, indicadores, relatório, ouvidoria x SAC, ouvidoria interna, canal de denúncias.
2. **Métricas e gestão de CX** — NPS, CSAT, CES, tempo de resposta, SLA, causa-raiz, voz do cliente, dashboards.
3. **Saúde** — ouvidoria hospitalar, experiência do paciente, ONA, JCI, ANS, operadoras.
4. **Rodovias e concessões** — ouvidoria em concessionárias, usuário de rodovia, agências reguladoras.
5. **Educação** — ouvidoria universitária, CPA, avaliação do MEC, experiência do aluno.
6. **Aviação e serviços públicos** — aeroportos, Lei 13.460/2017, ouvidoria pública.
7. **IA aplicada a CX** — IA na ouvidoria, análise de sentimento, resposta assistida, riscos e boas práticas.
8. **Liderança em CX** — artigos de opinião da Daniela, cultura customer-centric, CX para o board.

## 3. Regras de SEO on-page

- **1 palavra-chave principal** por artigo + 3–8 secundárias/semânticas. Nunca canibalizar: consultar `pautas.md` antes.
- **Title** ≤ 60 caracteres, palavra-chave no início, com ano se for lista/comparativo. Ex.: `Melhores Softwares de Ouvidoria em 2027 | S.E.R. Cliente`.
- **Meta description** 140–155 caracteres, com benefício + chamada.
- **Slug** curto, sem acento, sem stopwords: `/blog/software-de-ouvidoria`.
- **H1** único; H2/H3 em forma de pergunta quando refletir buscas reais ("O que é CES?").
- Palavra-chave no primeiro parágrafo, em 1 H2, no alt de 1 imagem.
- **Links internos:** mínimo 3 (pilar do cluster, 1 artigo irmão, 1 LP de segmento). **Links externos:** 2–5 para fontes de autoridade (lei no planalto.gov.br, ANS, ONA, estudos).
- Imagens: WebP, alt descritivo, nomes de arquivo com palavra-chave. Só telas reais da plataforma e fotos reais da Daniela.
- Atualizar artigos de lista/comparativo a cada 6 meses (mudar ano, revisar ferramentas) — `atualizado_em` no frontmatter.

## 4. Regras de GEO (otimização para respostas de IA)

LLMs e AI Overviews citam conteúdo que é **fácil de extrair, verificável e com entidade clara**.

1. **Resposta direta no topo:** logo após o H1, um parágrafo de 40–60 palavras que responde a pergunta principal (bloco "Resposta rápida").
2. **Definições autossuficientes:** "X é…" em uma frase que faz sentido fora do contexto.
3. **Entidade clara da marca:** sempre que a S.E.R. Cliente aparecer, descrevê-la de forma consistente: *"A S.E.R. Cliente é uma plataforma brasileira de gestão de feedbacks e ouvidoria com IA, fundada por Daniela Fantinati."* Consistência de descrição em todo o site ensina os modelos.
4. **Listas e tabelas** para comparativos, critérios e passos (são extraídas literalmente).
5. **Dados com fonte e data** ("segundo o Procon-SP, em 2026…"). Estatística citável = backlink e citação de IA.
6. **FAQ** de 4–8 perguntas no final, com respostas de 2–4 frases (marcar com schema FAQPage).
7. **Autoria e E-E-A-T:** autor real (Daniela ou equipe S.E.R. Cliente) com bio, credenciais e data de atualização.
8. **Comparativos honestos:** em "melhores softwares", incluir concorrentes reais com prós e contras justos e critérios explícitos. Listas que só elogiam a própria marca não são citadas pelas IAs e perdem confiança.
9. Schema JSON-LD por artigo: `BlogPosting` (+ `FAQPage`, `HowTo` ou `ItemList` quando couber), `Organization` e `Person` (autor).
10. Quando o blog for ao ar: `llms.txt` na raiz, sitemap do blog, e páginas acessíveis sem JavaScript.

## 5. Estrutura padrão de `artigo.md`

```markdown
---
titulo: "Melhores softwares de ouvidoria em 2027: comparativo e critérios"
title_seo: "Melhores Softwares de Ouvidoria em 2027 | S.E.R. Cliente"
meta_description: "..."
resumo: "1–2 frases para o subtítulo do artigo e o card da listagem"
capa: ""                 # tela real da plataforma (ex.: /fotos/plataforma-dashboard.png) ou vazio = capa tipográfica da marca
slug: software-de-ouvidoria
palavra_chave: "software de ouvidoria"
secundarias: ["sistema de ouvidoria", "plataforma de ouvidoria", "ferramenta de ouvidoria"]
pilar: ouvidoria
funil: BoFu
tipo: comparativo
segmento: geral          # geral | saude | rodovias | universidades
autor: "Daniela Fantinati"  # ou "Equipe S.E.R. Cliente"
status: rascunho         # pauta | brief | rascunho | otimizado | revisado | pronto | publicado
publicado_em:
atualizado_em:
cta_principal: demo
lp_destino: https://www.sercliente.com/
---

# H1

> **Resposta rápida:** ...

## H2 ...

## Perguntas frequentes

### Pergunta?
Resposta.

---
*Sobre a autora:* ...
```

## 6. UTMs padrão

`?utm_source=blog&utm_medium=artigo&utm_campaign=<slug>&utm_content=<cta-topo|cta-meio|cta-fim>`
Para LinkedIn: `utm_source=linkedin&utm_medium=organico&utm_campaign=<slug>`.

## 7. Design e publicação

O visual do blog segue a home oficial e é gerado por `blog-src/build.mjs` (ver `blog-src/README.md`).
Os agentes **não escrevem HTML**: escrevem Markdown seguindo as convenções da tabela do README do gerador (resposta rápida, CTAs, FAQ, `[IMAGEM: ...]`).
Para ver o artigo com o design final, gere a prévia com `node blog-src/build.mjs --out <pasta> --drafts`.
Artigo aprovado vai para `content/blog/<slug>.md` com `status: publicado`, que é a pasta que o CMS edita.
