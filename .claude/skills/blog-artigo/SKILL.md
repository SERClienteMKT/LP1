---
name: blog-artigo
description: Produz um artigo do blog da S.E.R. Cliente de ponta a ponta com o time de agentes (estrategista SEO → redator → otimizador IA → revisor → growth → editor-chefe). Use quando pedirem "escreve o artigo X", "/blog-artigo <tema ou slug>" ou "produz a próxima pauta".
---

# Produzir um artigo do blog

Argumento: tema, título ou slug. Sem argumento, pegue a pauta de maior nota com status `pauta` em `blog-redacao/pautas.md`.

Os arquivos ficam em `blog-redacao/artigos/<slug>/`. Leia `blog-redacao/README.md` se ainda não leu nesta sessão.

## Passos (cada um com o Agent tool, em sequência — cada etapa depende da anterior)

1. **Brief** — `blog-estrategista-seo`: "Escreva o brief.md para a pauta <tema>, slug <slug>." Se o slug não existir, ele define.
2. **Rascunho** — `blog-redator`: "Escreva o artigo a partir de blog-redacao/artigos/<slug>/brief.md."
3. **GEO** — `blog-otimizador-ia`: "Otimize blog-redacao/artigos/<slug>/artigo.md para respostas de IA e gere schema.json."
4. **Revisão** — `blog-revisor`: "Revise blog-redacao/artigos/<slug>/."
   - Se REPROVADO: volte ao `blog-redator` com "Aplique as correções obrigatórias de revisao.md" e revise de novo. Máximo 2 voltas; depois disso, pare e mostre ao usuário o que bloqueia.
5. **Growth** — `blog-growth`: "Adicione CTAs e crie distribuicao.md para <slug>."
6. **Aval** — `blog-editor-chefe`: "Dê o aval final de <slug> e atualize pautas.md e calendario.md."

## Ao final
Mostre ao usuário: título, palavra-chave, contagem de palavras, veredito da revisão, pendências `[A VERIFICAR]` / `[CITAÇÃO A VALIDAR COM A DANIELA]`, e o link para `blog-redacao/artigos/<slug>/artigo.md`. Não publique nada nem altere `index.html` ou `lp/`.
