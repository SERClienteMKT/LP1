# Redação do Blog S.E.R. Cliente

Central editorial do futuro blog da S.E.R. Cliente (www.sercliente.com/blog).
Esta pasta **não é publicada** (está no `.vercelignore`): aqui ficam guias, pautas e rascunhos.
Quando o blog entrar na LP, os artigos aprovados serão convertidos para HTML em `/blog/`.

## Objetivos

1. **Brand awareness** — a S.E.R. Cliente e a Daniela Fantinati como referência em ouvidoria e CX no Brasil.
2. **Lead generation** — tráfego qualificado (gestores de ouvidoria, CX, qualidade, diretoria) convertendo em "Agendar demo" e materiais ricos.
3. **SEO** — ranquear no Google para termos de ouvidoria, CX e métricas.
4. **Visibilidade em IA (GEO)** — ser citada por ChatGPT, Gemini, Perplexity, Copilot e Google AI Overviews quando alguém perguntar "qual o melhor software de ouvidoria?".

## O time (agentes em `.claude/agents/`)

| Agente | Papel | Entrega |
|---|---|---|
| `blog-editor-chefe` | Prioriza pautas, mantém o calendário, aprova a versão final | `pautas.md`, `calendario.md`, parecer final |
| `blog-curador-noticias` | Varre notícias recentes e tendências; acha pautas que podem explodir | `noticias/AAAA-MM-DD.md` |
| `blog-estrategista-seo` | Pesquisa palavra-chave, intenção de busca, SERP e concorrentes; escreve o briefing | `artigos/<slug>/brief.md` |
| `blog-redator` | Escreve o artigo na voz da marca a partir do briefing | `artigos/<slug>/artigo.md` |
| `blog-otimizador-ia` | Otimiza para respostas de IA (GEO/AEO): definições, FAQ, dados citáveis, schema | ajustes em `artigo.md` + `schema.json` |
| `blog-revisor` | Checagem de fatos, regras de marca, português, conformidade | `artigos/<slug>/revisao.md` |
| `blog-growth` | CTAs, iscas de lead, links internos, UTMs, posts de LinkedIn e newsletter | `artigos/<slug>/distribuicao.md` |

## Fluxo de produção

```
curador-noticias ─┐
                  ├─> editor-chefe (pauta priorizada)
estrategista-seo ─┘          │
                             v
         estrategista-seo: brief.md
                             v
              redator: artigo.md (rascunho)
                             v
         otimizador-ia: GEO + schema.json
                             v
         revisor: revisao.md  ──(reprovado)──> redator
                             v (aprovado)
           growth: CTAs + distribuicao.md
                             v
        editor-chefe: status "pronto para publicar"
```

Atalhos (skills):
- `/blog-artigo <tema ou slug>` — roda o fluxo completo de um artigo.
- `/blog-noticias` — curadoria da semana + pautas quentes.

## Estrutura

```
blog-redacao/
  README.md            este arquivo
  guia/marca.md        fatos do produto, voz, regras proibidas  ← todo agente lê antes
  guia/seo-geo.md      padrões de SEO, GEO, estrutura de artigo e frontmatter
  pautas.md            backlog priorizado de pautas
  calendario.md        o que sai em cada semana
  noticias/            curadorias semanais
  artigos/<slug>/      brief.md, artigo.md, schema.json, revisao.md, distribuicao.md
```

Status de cada artigo fica no frontmatter de `artigo.md`: `pauta → brief → rascunho → otimizado → revisado → pronto → publicado`.
