# Revisão — Gol cortou pela metade as reclamações por passageiro entre 2022 e 2025: o que os dados da ANAC ensinam sobre medir atendimento
Data: 2026-12-14 (2ª rodada)
Veredito: REPROVADO (1 correção obrigatória nova, de correção rápida; as 4 da 1ª rodada foram resolvidas)

Base da conferência: `blog-redacao/noticias/2026-12-14-conferencia-pdfs.md` (texto extraído do boletim, p. 19–20, e do guia da ANAC), arquivo de casos (caso 11) e as fontes web abertas na 1ª rodada.

## Obrigatórias da 1ª rodada — situação
1. Linha de autor duplicada (antiga l. 26): **removida**. OK.
2. `[A VERIFICAR]` dos anos da satisfação: **resolvido**. Conferência p. 20: Gol 3,3 (2022), 3,5 (2023), 3,8 (2025), sem 2024. Bate com a tabela (l. 62) e com a leitura 2 (l. 70).
3. Definição de índice de solução: **corrigida** (l. 100 e l. 182), alinhada à ressalva da Consumidor Moderno. OK.
4. `datePublished`: **"PREENCHER_NA_PUBLICACAO"**. OK.

Também conferido: tempo médio de resposta da Gol 3,1 (2022) e 5,1 (2023), p. 20, bate com a l. 63. "Até 10 dias corridos" (l. 133, l. 215 e schema) confirmado no guia ("a contar do registro da reclamação") e no gov.br. Série 107,9/76,9/55,6/51,0 e solução 78,3%/83,3%/86,6% batem com a p. 19.

## Obrigatórias (bloqueiam publicação)

1. **A coluna "Média do setor 2025" cita uma página que traz outra média.** Na l. 56, a tabela tem como fonte "Boletim Anac Consumidor 2025, p. 19–20". Mas a coluna traz 75,6 / 82,8% / 5,8 dias, e a conferência dessas páginas registra outra referência, a **média das empresas brasileiras em 2025: 73,2 reclamações por 100 mil, 86,2% de solução e satisfação de 3,8**. Os valores 75,6, 82,8% e 5,8 vêm do panorama geral do setor (caso 11), não das p. 19–20, e a conferência dos PDFs não os registra.
   O problema não é só de citação. Na l. 155 e na FAQ da l. 230, o 86,6% de solução da Gol aparece ao lado de 82,8%, o que sugere desempenho acima da média. Contra a média das brasileiras, da mesma página e da mesma série, a Gol fica praticamente igual (86,6% x 86,2%) e empata na satisfação (3,8 x 3,8).
   Correção, uma das duas opções:
   - (a) **Preferível:** na tabela da Gol (l. 58–63), usar a média das brasileiras da p. 19–20: 73,2; 86,2%; 3,8; e "—" no prazo, se a página não trouxer esse dado. Rotular a coluna "Média das companhias brasileiras 2025". Na leitura 1 (l. 69) e na resposta rápida, "abaixo da média das brasileiras (73,2)". Manter 75,6 / 82,8% / 5,8 só na tabela do setor (l. 39–44), com a página correta.
   - (b) Manter 75,6 / 82,8% / 5,8, mas corrigir a fonte da l. 56 para a página do panorama geral, rotular "média geral do setor no boletim" e acrescentar uma nota: "Na mesma edição, a média das companhias brasileiras foi de 73,2 por 100 mil e 86,2% de solução (p. 19)." A l. 155 precisa dessa ressalva.
   Em qualquer opção, quem tiver o PDF confirma em que página estão 75,6, 82,8%, 5,8 dias, 98.424 e as variações, e corrige a citação.

## Recomendadas

1. **Prazo da Gol desde 2022.** Com a série completa na tabela (3,1 → 5,1 → 4,9 → 6,5), recortar só "2024 para 2025" (l. 24, 71, 73 e 87) fica aquém do dado. De 2022 a 2025, o prazo da Gol mais que dobrou (+3,4 dias). Sugestão para a l. 71: "**Prazo (2022 a 2025):** subiu de 3,1 para 6,5 dias; só de 2024 para 2025, +1,6 dia." Na l. 73: "De 2022 a 2025, a Gol melhorou em volume e solução e piorou em prazo." Isso reforça a tese do artigo.
2. FAQ "Ainda posso reclamar... no consumidor.gov.br?" (l. 227 e schema): a TMC informa que a ANAC "incentiva as companhias a continuarem no Consumidor.gov". Incluir essa informação para responder à pergunta.
3. L. 165: "Aeroportos, rodovias, energia e saúde suplementar já vivem o modelo 'canal oficial + prazo + painel'" é uma generalização sem fonte. Suavizar: "respondem a reguladores que acompanham reclamações e prazos."
4. L. 235: "com a trilha de auditoria que o regulador pede como evidência" → "com trilha de auditoria que facilita a evidência para o regulador".
5. schema.json: `alumniOf: Columbia Business School` tem base num curso (CX Strategy). Remover o campo ou trocá-lo por `hasCredential`.
6. Link para a BC4 (l. 161): publicar a BC4 antes ou retirar o link.
7. Palavra-chave exata no 1º parágrafo: na l. 28, "reclamações contra companhias aéreas **na ANAC**".

## Proibições absolutas — reconferidas
Sem ISO/SOC 2, sem Google SSO, sem "automaticamente", sem números da LP e sem clientes citados. Só a Gol é nomeada, sem causa atribuída e com período em toda menção. Anac Passageiro e consumidor.gov.br não são misturados. As citações da Daniela estão marcadas e a bio está conforme `marca.md`. Aviso informativo presente. OK.

## Fontes verificadas
- Boletim Anac Consumidor 2025, p. 19–20 (via conferência de 2026-12-14): série da Gol OK; média do setor da coluna l. 58–63 **não corresponde** às páginas citadas (obrigatória 1).
- Guia ANAC para empresas aéreas (via conferência): "até 10 dias corridos, a contar do registro". OK.
- gov.br, serviço "Registrar reclamação contra empresa aérea": 10 dias corridos, 30 dias para avaliar. OK.
- TMC, 14/04/2026: OK. Serpro, 03/07/2026: OK. Consumidor Moderno, 27/11/2026: OK.

## Marcas pendentes no texto
- `[CITAÇÃO A VALIDAR COM A DANIELA]` (l. 83 e 187): validar antes de `pronto`; se não forem validadas, trocar `autor` para "Equipe S.E.R. Cliente".
- `[IMAGEM: gráfico ...]` (l. 75): a produzir pela equipe. Se adotar a opção (a), a linha de referência passa a ser 73,2.
- Nenhum `[A VERIFICAR]` remanescente.

## Nota do editor (2026-12-14): obrigatória da 2ª rodada resolvida
- A tabela e as leituras da Gol passaram a usar a média das companhias brasileiras do Boletim Anac Consumidor 2025, conferida no PDF:
  - 73,2 reclamações por 100 mil passageiros (p. 19);
  - 86,2% de solução (p. 19);
  - satisfação 3,8 (p. 20);
  - 5,8 dias de resposta (p. 17: "as empresas brasileiras levaram 5,8 dias").
- A média geral (75,6, incluindo as estrangeiras) aparece só rotulada como "todas as companhias".
- A leitura de prazo passou a cobrir 2022–2025 (de 3,1 para 6,5 dias), como recomendado.
- Veredito final: APROVADO. Antes de `pronto`, falta validar as citações da Daniela.
