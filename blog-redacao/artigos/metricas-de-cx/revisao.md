# Revisão — 10 métricas de CX que todo board quer ver (e como calcular cada uma)
Data: 2026-11-16
Veredito: APROVADO COM AJUSTES MENORES

Status do artigo mantido em `otimizado`. Depois que as 3 obrigatórias forem corrigidas, o editor muda para `revisado`, sem precisar de nova revisão completa.

## Resumo do checklist
- **1. Proibições absolutas:** OK. Não há ISO/SOC 2, Google SSO, "automático/automaticamente", "garante/assegura", "única brasileira", PUC, ano nos prêmios, cliente citado, concorrente citado nem número do mock da LP (612 / 96% / NPS 68). O "NPS 52" da abertura é cena ilustrativa. O aviso "números ilustrativos" está na linha 66.
- **2. Fatos e fontes:** OK. Decreto 13.135/2026 confirmado no Planalto (ver abaixo). Nenhuma marca `[A VERIFICAR]` remanescente e nenhuma citação da Daniela.
- **3. Produto:** OK. Todos os recursos citados estão em `marca.md` e no `index.html`: CES/CSAT/NPS após a resolução, alertas de recorrência e tendência, Qualidade Total, SLA por tipo com alertas antes do vencimento, dashboard executivo, multiunidade, relatório de conformidade em 1 clique com análise comentada por IA, exportação xls/ppt/BI e protocolo acompanhado por link.
- **4. SEO/GEO:** OK, com ressalvas nas recomendadas.
  - Title com 58 caracteres. Meta description com 152.
  - Palavra-chave no title, no H1, num H2 e no alt da imagem.
  - Resposta rápida com cerca de 55 palavras.
  - FAQ presente.
  - Links internos acima de 3, mas ver a obrigatória 2.
- **5. Texto:** bom. Frases curtas, siglas explicadas na primeira menção e aviso informativo presente na seção regulatória e na FAQ.
- **Contas:** todas refeitas e corretas.
  - NPS 55 − 20 = 35 (220 + 100 + 80 = 400).
  - CSAT 246/300 = 82%.
  - CES: distribuição soma 200. Produtos somam 1.080. 150/200 = 75%. Média 1.080/200 = 5,4.
  - Tempo de 1ª resposta: soma 60 h, média 12 h, mediana 4 h. A frase "4 de 5 em até 5 h" confere.
  - Tempo de resolução 840/120 = 7 dias.
  - SLA 444/480 = 92,5%.
  - FCR 186/300 = 62%.
  - Recorrência 75/500 = 15%.
  - Resolutividade 190/250 = 76%. Diferença para 95% = 19 pontos.
  - Por mil: 1.100/250.000 = 4,4 e 1.240/310.000 = 4,0. Volume +12,7%, que o texto arredonda para "cerca de 13%".
  - Churn 60/2.000 = 3%.
- **schema.json:** bate com o texto.
  - headline, description, image e dateModified iguais ao frontmatter.
  - 10 itens do ItemList iguais às fórmulas do texto.
  - As 9 perguntas e respostas do FAQPage são idênticas às do artigo.
  - Author = Organization, coerente com "Equipe S.E.R. Cliente".
  - `datePublished` está como "PREENCHER_NA_PUBLICACAO": preencher ao publicar.

## Obrigatórias (bloqueiam publicação)

1. **Linha 45:** `Métrica e KPI não são a mesma coisa. **KPI (*key performance indicator*, indicador-chave de desempenho) é a métrica ... prazo.**`
   - **Problema:** o gerador não aceita itálico dentro de negrito. Em `blog-src/build.mjs` (linha 103), o negrito usa `\*\*([^*]+)\*\*`, que falha quando há `*` no meio. O resultado é a página publicada mostrando `**KPI (` e `prazo.**` como texto literal.
   - **Correção:** tirar o itálico de dentro do negrito, por exemplo `**KPI (key performance indicator, indicador-chave de desempenho) é a métrica que a empresa escolheu como prioridade, com meta, dono e prazo.**`. Outra opção é passar a definição para um parágrafo próprio, todo em negrito e sem `*` interno, para virar "definição destacada".

2. **Links internos para artigos ainda não publicados:**
   - `https://www.sercliente.com/blog/ouvidoria/` (linha 208)
   - `https://www.sercliente.com/blog/relatorio-de-ouvidoria/` (linha 318)
   - **Problema:** os dois estão com `status: otimizado` em `blog-redacao/` e não existem em `content/blog/`. Se este artigo sair antes, os links dão 404.
   - **Correção:** publicar os dois antes deste ou junto com ele. Se não der, retirar os links até eles irem ao ar. O artigo continua com 3 ou mais links internos válidos: B1 `software-de-ouvidoria` (revisado) e as LPs de saúde, rodovias e universidades.

3. **Referências a guias que não existem e não têm link.** O leitor procura o guia e não encontra nada:
   - linha 47: "veja o guia de métricas de experiência do cliente"
   - linha 72: "Detalhes no guia de NPS pós-atendimento."
   - linha 107: "Mais no guia de CSAT."
   - linha 139: "Guia completo de CES." (frase solta)
   - linha 208: "Prazos por tipo de manifestação estão no guia de SLA na ouvidoria."
   - **Correção:** remover essas frases agora e inserir os links quando P2, C1, C2, C3 e C5 forem publicados. Registrar a pendência no calendário.

## Recomendadas

1. **Tabela, linha 56, métrica 4.** A fórmula curta é "mediana do tempo até a 1ª resposta", mas a seção 4 traz como fórmula a **média** (`soma ÷ nº`). Harmonizar, por exemplo: "média e mediana do tempo até a 1ª resposta".
2. **Linhas 104–105, 182–183, 199–200, 226–227, 243–244 e 264–265.** "**Exemplo calculado:** ..." e o resultado em negrito estão em linhas seguidas, sem linha em branco. O gerador junta as duas num único parágrafo e a quebra se perde. Deixar uma linha em branco entre elas ou usar `- ` como nas métricas 1, 3 e 4.
3. **FAQ com 9 perguntas.** O `seo-geo.md` pede de 4 a 8. A pergunta "Como calcular o CES (Customer Effort Score)?" é a que mais conflita com a pauta C1, que tem "customer effort score" como foco segundo o brief. Sugiro cortá-la e retirá-la também do `schema.json`.
4. **Palavra-chave no primeiro parágrafo do corpo.** Hoje "métricas de CX" aparece na resposta rápida e só no 3º parágrafo (linha 30). Inserir o termo na cena de abertura (linhas 26–28).
5. **Capa** `/lp/assets/plataforma/dashboard.png`. O brief pede para não repetir a tela de dashboard do B1, que usa `/fotos/plataforma-dashboard.png`. A tela de relatórios já é capa do `relatorio-de-ouvidoria`. Sugestão: `/lp/assets/plataforma/feedback.png` ou capa tipográfica (`""`).
6. **Linha 357:** "Toda KPI é métrica" → "Todo KPI é métrica". KPI = indicador, masculino, como o próprio texto usa no restante.
7. **Linha 206, opcional:** informar a vigência, por exemplo "em vigor desde novembro de 2026". O art. 25 fixa 20 dias após a publicação, e a publicação no DOU foi em 13/10/2026. Isso ajuda o leitor que ainda encontra o 11.034 citado em outros sites.
8. **Linha 84, opcional:** a Bain chama os notas 7–8 de "passivos". Pode-se escrever "neutros (ou passivos, na terminologia da Bain)".

## Fontes verificadas
- https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/decreto/d13135.htm — **OK.**
  - Decreto 13.135, de 9/10/2026 (DOU de 13/10/2026), regulamenta o CDC quanto ao SAC.
  - **Art. 24** traz literalmente: "Fica revogado o Decreto nº 11.034, de 5 de abril de 2022."
  - **Art. 21, caput:** "As demandas do consumidor que não sejam urgentes serão respondidas no prazo de até sete dias corridos, contado da data de seu registro."
  - **Art. 1º, parágrafo único:** sujeita fornecedores (I) de produtos e serviços regulados pelo Poder Executivo federal e (II) de serviços financeiros digitais supervisionados pelo BCB.
  - Art. 25: vigência 20 dias após a publicação.
  - O texto do artigo confere.
- https://www.planalto.gov.br/ccivil_03/_Ato2019-2022/2022/Decreto/D11034.htm — **OK.** A página traz a nota "(Revogado pelo Decreto nº 13.135, de 2026)". O artigo já não cita o art. 13 do 11.034, como estava no brief.
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm — **OK.**
  - Art. 16: 30 dias, prorrogável de forma justificada uma única vez por igual período.
  - Art. 1º, §3º: aplicação subsidiária aos serviços públicos prestados por particular.
  - Não há alteração nesses dispositivos.
- https://hbr.org/2003/12/the-one-number-you-need-to-grow — **OK.** "The One Number You Need to Grow", Frederick F. Reichheld, HBR, dezembro de 2003.
- https://hbr.org/2010/07/stop-trying-to-delight-your-customers — **OK.**
  - "Stop Trying to Delight Your Customers", Matthew Dixon, Karen Freeman e Nicholas Toman, HBR, julho–agosto de 2010.
  - A tese de que reduzir o esforço pesa mais que encantar é confirmada por fontes secundárias, porque o texto completo tem paywall: [cópia em beyondphilosophy.com](https://beyondphilosophy.com/wp-content/uploads/2013/07/Stop-Trying-to-delight.pdf), [HBR Store](https://store.hbr.org/product/stop-trying-to-delight-your-customers/R1007L).
  - O artigo não repete as estatísticas "94%/96%", como o brief pedia.
- https://nps.bain.com/about/measuring-your-net-promoter-score/ — **OK.** Promotores 9–10, passivos 7–8, detratores 0–6, NPS = % promotores − % detratores. Os passivos contam no total.
- Links internos:
  - `/blog/software-de-ouvidoria/`: OK (revisado).
  - `/lp/saude/`, `/lp/rodovias/`, `/lp/universidades/`: OK.
  - `/blog/ouvidoria/` e `/blog/relatorio-de-ouvidoria/`: ainda não publicados (obrigatória 2).
- Imagem `lp/assets/plataforma/relatorios.png`: existe e é tela real, com subassunto, local, manifestante e origem. O alt confere.
- Convenções do `blog-src/README.md`: OK, exceto a obrigatória 1.
  - `pilar: metricas` existe em `CATS` do gerador.
  - Conferidos: resposta rápida, definição em negrito (linha 37), notas em itálico, 3 CTAs com citação logo abaixo, cta-fim até o `---`, FAQ em `###`, `[IMAGEM:]`, `*Sobre a S.E.R. Cliente:*` e `*Atualizado em*`.
