# Revisão — Benchmarks de ouvidoria e SAC no Brasil em 2026: prazo de resposta e índice de solução por setor
Data: 2026-12-14 (2ª e última rodada)
Veredito: APROVADO, com uma condição de publicação (abaixo)

## Resultado da 2ª rodada: obrigatórias da 1ª rodada

1. **NIP "8 em 10 em até 5 dias": RESOLVIDA.**
   - Linhas 61, 86 e 120: o "8 em 10" agora aparece sem prazo e com a ressalva "a matéria não informa o ano".
   - Os 5 dias passaram para a coluna da norma, com a ressalva "é a regra da NIP, não tempo medido".
   - O caso 15 do arquivo de business cases foi corrigido: as duas frases estão separadas, com a nota "NÃO está na fonte".
2. **Linha 161, mistura de fontes: RESOLVIDA.** Agora a linha cita só o Consumidor.gov.br em 2025 (81,43% e 6 dias).
3. **Tabela de prazos sem ressalva por linha: RESOLVIDA.** A coluna "Atenção ao comparar" foi incluída, com ressalva de método nas 4 linhas: SAC (decreto x 2025 em segunda instância), ANAC (outra plataforma e outro período), UFMG (caso isolado, 21,7 x 20,8) e NIP (regra, não medida).
4. **BC, "-36%": RESOLVIDA.** O número saiu. A linha 138 descreve só o método, e nenhuma instituição é nomeada.
5. **Links para BC2 e BC6 não publicados: CONDIÇÃO DE PUBLICAÇÃO.** Não é correção de texto.
   - As linhas 114 (`/blog/reclamacoes-companhias-aereas-anac/`) e 132 (`/blog/ouvidoria-universitaria-ufmg/`) apontam para artigos que ainda não estão em `content/blog/`.
   - O BC4 não pode ir para `pronto` nem ser publicado antes do BC2 e do BC6. A alternativa é publicar sem esses dois links.
   - Mesmo sem eles, sobram 4 links internos publicados.

## Checagem dos números da ANAC (conferência de `noticias/2026-12-14-conferencia-pdfs.md` + dados do coordenador)

- 98.424 reclamações, 82,8% de solução, 5,8 dias e 75,6 por 100 mil passageiros: OK. São a média geral de todas as companhias. A linha 60 não diz que é média das brasileiras, cujo valor é 73,2. Não há erro, mas veja a 1ª recomendação.
- "Até 10 dias" (p. 5): OK. O guia da ANAC diz "10 dias corridos, a contar do registro".
- Gol: 107,9 → 76,9 → 55,6 → 51,0; solução 78,3% (2022) → 86,6% (2025); satisfação 3,3 (2022) → 3,8 (2025); tempo de resposta 4,9 (2024) → 6,5 (2025): todos OK (p. 19–20).
- UFMG:
  - 21,7 dias no texto: OK.
  - 20,8 dias: aparece só no gráfico, como o artigo diz. OK.
  - Satisfação de 47,01% contra 34,43% da média federal: OK.
  - Crescimento de +39% contra +32% das ouvidorias federais: OK.

## Proibições de marca: todas OK
Não há ISO/SOC 2, Google SSO nem "automaticamente". Também não há número da LP, cliente citado, "única brasileira", PUC ou ano em prêmio. Nenhuma instituição do ranking do BC nem concessionária da ARTESP é nomeada. As 2 citações da Daniela estão marcadas (linhas 116 e 163) e precisam ser validadas antes de publicar. Não há canibalização de `metricas-de-cx` nem de `relatorio-de-ouvidoria`. Não restam marcas `[A VERIFICAR]`.

## Recomendadas (não bloqueiam)
- **Linha 60:** "75,6 por 100 mil passageiros (média geral, todas as companhias; +3,4%)". Evita confusão com os 73,2 das brasileiras.
- **Linha 128:** o relatório da UFMG traz 1.420 (p. 2–3) e 1.422 (p. 12). Usar "cerca de 1.420" ou citar os dois números, na tabela e no texto.
- **Linha 120:** "O prazo da NIP é de, no máximo, 5 dias". Atribuir à fonte ("segundo a matéria") e mandar conferir a norma da ANS, como já faz a linha 86.
- **Linha 62:** trocar "Mesma fonte" por "Medicina S/A (27/02/2026), com dados da Senacon".
- **Meta description:** trocar "reclamações por cliente" por "reclamações por passageiro". O artigo não traz taxa por cliente.
- **Alt da imagem (linha 197):** a tela mostra volume e status. Sugestão: "Dashboard da S.E.R. Cliente com volume de feedbacks e distribuição por status".
- **Linha 94:** o art. 2º fala em reclamações registradas "no SNDC e no regulador competente".
- **Linha 43:** os percentuais do MPMG não fecham com os absolutos da própria nota. Manter atribuído ao Procon-MG.

## Fontes verificadas
- Decreto 13.135/2026 (Planalto): OK, arts. 1º, 2º, 17, 21 (§3º), 24 e 25.
- Lei 13.460/2017, art. 16: OK.
- MPMG, 09/08/2024: OK.
- Consumidor Moderno, 27/11/2026: OK em todos os números.
- Medicina S/A, 27/02/2026: OK depois da correção.
- Boletim Anac Consumidor 2025 e guia ANAC: OK, conferidos em `noticias/2026-12-14-conferencia-pdfs.md`.
- Relatório UFMG 2025: OK, com a ressalva 1.420/1.422.
- Folha de Pernambuco (2022) e ARTESP: conferidos contra os casos 15 e 18 [FATO].
- Banco Central: só o método, sem número e sem nomes. OK.

## Status
Pedido ao editor: mudar `status` do artigo para `revisado`. O revisor não editou o artigo. A passagem para `pronto` fica bloqueada até três coisas acontecerem: publicação do BC2 e do BC6 (ou retirada dos dois links), validação das 2 citações da Daniela e preenchimento de `datePublished` no schema.
