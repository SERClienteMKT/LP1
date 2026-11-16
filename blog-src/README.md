# Blog S.E.R. Cliente — design, gerador e CMS

## O que existe hoje

| Arquivo | Função |
|---|---|
| `blog-src/blog.css` | Visual do blog, com a mesma linguagem da home oficial: Plus Jakarta Sans, nav preta com blur, verdes `#26A24C`/`#32CC61`, títulos 700 com tracking negativo, cards brancos, rodapé `#EEECEA` |
| `blog-src/build.mjs` | Gerador sem dependências: Markdown com frontmatter → HTML estático (`/blog/` e `/blog/<slug>/`) |

O que o gerador monta a partir do Markdown:
- **Listagem:** hero escuro, filtro por tema, artigo em destaque e grade de cards.
- **Artigo:**
  - hero com breadcrumb, autor e tempo de leitura;
  - bloco "Resposta rápida", definição destacada, tabela comparativa com a coluna S.E.R. em verde e CTAs no meio do texto;
  - FAQ em sanfona, caixa do autor e sumário lateral que acompanha a leitura;
  - CTA de demo, compartilhar (LinkedIn, WhatsApp e copiar link), artigos relacionados, banner de demo e rodapé igual ao da home.
- **SEO:** title, description, canonical, Open Graph, JSON-LD do `schema.json` do artigo e `noindex` para o que ainda não foi publicado.

### Gerar a prévia
```bash
node blog-src/build.mjs --out <pasta-de-previa> --drafts --demo
```
- `--drafts` inclui artigos que ainda não estão com `status: publicado`.
- `--demo` mostra os cards "Em produção" do calendário. **Use só na prévia, nunca em produção.**
- Sem `--drafts`, o gerador publica apenas `status: publicado`.

## Convenções de Markdown que o gerador entende

| No Markdown | Vira |
|---|---|
| `> **Resposta rápida:** ...` | Caixa escura de resposta rápida (GEO) |
| Parágrafo inteiro em `**negrito**` | Definição destacada |
| Parágrafo inteiro em `*itálico*` | Nota (avisos legais) |
| `<!-- CTA: cta-topo \| texto \| url -->` + citação logo abaixo | Card de CTA (escuro no topo, claro no meio) |
| `<!-- CTA: cta-fim \| ... -->` + seção até o `---` | Caixa final de conversão |
| `## Perguntas frequentes` + `### Pergunta` | FAQ em sanfona |
| `[IMAGEM: ... fotos/x.png \| alt: "..."]` | Figura com a tela **real** indicada |
| `*Sobre a S.E.R. Cliente:* ...` | Texto da caixa do autor |

Frontmatter usado pelo layout: `titulo`, `title_seo`, `meta_description`, `resumo` (subtítulo e card), `capa` (imagem real ou vazio para a capa tipográfica), `pilar` (tema/cor da capa), `autor`, `publicado_em`, `atualizado_em`, `status`, `slug`.

---

## CMS: Decap CMS com login pelo GitHub (implementado)

### Como funciona
```
www.sercliente.com/admin/  ──"Entrar com o GitHub"──>  /api/cms-auth → GitHub → /api/cms-callback
        │
        │ editor salva → cria um pull request (fluxo Rascunho → Em revisão → Pronto)
        v
content/blog/<slug>.md  +  content/blog/imagens/
        │ "Publicar" = merge na main
        v
Vercel faz o deploy e roda:  node blog-src/build.mjs --src content/blog --out .
        v
www.sercliente.com/blog/<slug>/
```

| Arquivo | Função |
|---|---|
| `admin/index.html` | Painel (Decap CMS 3.17.3) com a prévia usando o CSS do blog e 2 botões próprios: **Resposta rápida** e **Chamada para demo** |
| `admin/config.yml` | Campos do artigo: título, resumo, tema, autor, capa, datas, status e um grupo opcional de SEO |
| `api/cms-auth.js`, `api/cms-callback.js` | Login OAuth com o GitHub (o token nunca fica salvo no servidor) |
| `content/blog/` | Só artigos publicados, um arquivo `.md` por artigo. As imagens enviadas pelo painel ficam em `content/blog/imagens/` |
| `vercel.json` | Roda o gerador no deploy. Sem nenhum artigo publicado, o gerador não cria `/blog/` e o site fica igual ao de hoje |

### Configuração (uma vez só, feita por quem administra o GitHub e a Vercel)
1. **Criar o OAuth App no GitHub.** Pode ser na organização SERClienteMKT, em *Settings → Developer settings → OAuth Apps → New OAuth App*:
   - Homepage URL: `https://www.sercliente.com`
   - Authorization callback URL: `https://www.sercliente.com/api/cms-callback`
2. **Cadastrar as variáveis na Vercel** (*Project → Settings → Environment Variables*, ambiente Production):
   - `GITHUB_OAUTH_CLIENT_ID`: o Client ID do app
   - `GITHUB_OAUTH_CLIENT_SECRET`: o Client Secret do app
   - `CMS_SITE_URL`: `https://www.sercliente.com`
3. **Dar acesso de escrita** (Write) ao repositório `SERClienteMKT/LP1` para a conta GitHub de cada pessoa que vai editar o blog.
4. **Fazer o deploy** com estes arquivos. Depois, entrar em `https://www.sercliente.com/admin/`.

Se o repositório for público, dá para usar `GITHUB_OAUTH_SCOPE=public_repo`, que concede menos permissões.

### Fluxo editorial
- **Novo artigo** no painel → fica como *Rascunho*, num pull request.
- *Em revisão* → a agência ou o revisor confere a prévia do PR na Vercel.
- *Pronto* → **Publicar**: o merge na `main` dispara o deploy e o artigo entra no ar em ~1 minuto.
- Artigos produzidos pelos agentes (em `blog-redacao/`) entram no painel assim: depois de aprovados, `artigo.md` é copiado para `content/blog/<slug>.md` (com `status: publicado` e `publicado_em`) e o `schema.json` para `content/blog/<slug>.schema.json`. A partir daí, qualquer ajuste pode ser feito pelo painel.

### Dicas para quem edita
- Use o botão **Resposta rápida** logo após a introdução: é o trecho que Google e IAs mais citam.
- Use **Chamada para demo** uma ou duas vezes no texto. O link já vem com UTM.
- Tabelas: troque o editor para **Markdown** (alternância no topo do campo) e escreva no formato `| coluna | coluna |`.
- Imagens: só telas reais da plataforma ou fotos reais. Nunca imagem gerada da Daniela.
- Perguntas frequentes: título `## Perguntas frequentes` e cada pergunta como `### Pergunta?`. O site monta a sanfona e os dados estruturados sozinho.

### Testar o painel localmente (opcional)
Rode `npx decap-server` na raiz do repositório, sirva o site em `localhost` e abra `/admin/`. O `local_backend: true` dispensa o login e grava os arquivos direto na pasta.

### Ainda depende da LP (não feito)
- Link "Blog" na nav e no rodapé da home e das LPs
- `/blog/` no `sitemap.xml` e `llms.txt` na raiz
- Formulário de isca/newsletter em `/api/submit-lead`
