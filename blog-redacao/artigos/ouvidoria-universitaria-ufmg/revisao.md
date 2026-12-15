# Revisão — Mais manifestações, mesma equipe, prazo menor: o que a ouvidoria da UFMG ensina às universidades
Data: 2026-12-14 (2ª e última rodada)
Veredito: APROVADO COM AJUSTES MENORES. São 2 trocas de texto, cada uma em uma linha (mais o espelho no schema). O editor confere sem nova rodada e só depois muda o status para `revisado`.

## Rodada 1: obrigatórias
1. [FONTE A VERIFICAR] do INEP (l. 161) — RESOLVIDO. Agora é texto genérico, sem número de indicador.
2. Causa do resultado (l. 130) — RESOLVIDO. Agora cita a frase do relatório (p. 5) e diz que ele não detalha processo nem ferramenta.
As recomendadas também foram aplicadas: "pontos percentuais", período 2021–2025 no consumidor.gov.br, "seção de metodologia", ressalva da greve na resposta rápida e `alumniOf` removido do schema.

## Obrigatórias (ajustes de uma linha antes de publicar)
1. **l. 97 e FAQ l. 215 (e schema, FAQ 3):** "o prazo da ouvidoria caiu para cerca de 22 dias" / "ficou em cerca de 22 dias". O relatório informa 21,7 dias (p. 5 e 12). Partindo de 22,8, arredondar para "cerca de 22" esconde o tamanho da queda (1,1 dia) e afasta o texto do número exato que a IA vai citar. → Usar "caiu de 22,8 para 21,7 dias" na l. 97 e "21,7 dias em 2025, segundo o texto do relatório" na FAQ e no schema. Na l. 52, tirar "e arredondamos para 'cerca de 22 dias'".
2. **l. 60:** "O relatório lê esse crescimento como sinal de confiança no canal." A conferência do PDF (`noticias/2026-12-14-conferencia-pdfs.md`) não traz esse trecho. No levantamento de 11/12, essa leitura aparece como [INTERPRETAÇÃO] nossa, não como frase do relatório. Atribuir à UFMG uma leitura que não foi conferida é erro de fonte. → Trocar por "Uma leitura possível é que o canal ganhou confiança." (ou citar o trecho exato, se ele existir no PDF).

## Recomendadas
- l. 45 e l. 113: "associada pelo relatório à queda de pedidos ao SIC". A conferência confirma as bases de 19 para 25 (p. 7 e 13), mas não a associação com a queda dos pedidos, que vem só do levantamento de 11/12. Se ninguém encontrar o trecho no PDF, trocar por "o relatório destaca a ampliação de 19 para 25 bases".
- l. 52: "O valor de 20,8 dias aparece só no gráfico 3". A conferência confirma que 20,8 não aparece no texto, mas a extração não lê o gráfico. Manter, já que o levantamento de 11/12 registrou o gráfico, ou escrever "segundo o gráfico 3".
- l. 54: vale acrescentar o outro fator que o relatório aponta (p. 5–6): em 2025, os fluxos de denúncia, irregularidade e assédio passaram para a Comissão de Integridade, "o que tende a ampliar os prazos". Isso deixa a leitura da queda ainda mais equilibrada.
- `datePublished` no schema: alinhar com `publicado_em` na publicação.

## Conferência dos números da UFMG (contra `2026-12-14-conferencia-pdfs.md`)
- 1.420 (p. 2–3) e 1.422 (p. 12), divergência declarada na nota da tabela — OK
- +39% sobre 2024; ouvidorias federais +32% — OK
- Satisfação 47,01% x 34,43%, diferença de 12,58 p.p. — OK
- Prazo 22,8 (2024, ano de greve) para 21,7 (2025), p. 5 e 12 — OK na tabela e no H3; l. 97 e FAQ: ver obrigatória 1
- SIC de 19,3 para 16,8, menor da série — OK
- Plano de Dados Abertos de 19 para 25 — OK (associação: ver recomendadas)
- "a equipe segue do mesmo tamanho, mas a demanda quase triplicou", desde 2011 — OK (p. 12); "+277%" ausente — OK
- Citações literais das p. 5 ("o esforço da equipe...") e p. 6 ("um fluxo mais lento...") — OK
- Portaria CGU 116/2024 e Lei 13.460/2017 como base — OK (p. 1)

## Proibições, produto e SEO
Sem alterações desde a rodada 1. Todos os itens estão OK: não há "automático", SLA "configurável", nada de "Conforme MEC e INEP", aviso "A UFMG não é cliente" presente, citação da Daniela marcada, bio correta, recursos de produto conforme `marca.md`, meta description com 152 caracteres, FAQ batendo com o schema e links internos existentes.

## Fontes verificadas
- Lei 13.460/2017, art. 16 (planalto.gov.br) — OK
- Lei 10.861/2004, art. 11 (planalto.gov.br) — OK
- Relatório UFMG 2025 — conferido via `noticias/2026-12-14-conferencia-pdfs.md` (o PDF não foi lido diretamente por este revisor)
- Consumidor Moderno (27/11/2026) e gov.br/Seres — não reabertos; o conteúdo bate com o caso 17 e o brief
