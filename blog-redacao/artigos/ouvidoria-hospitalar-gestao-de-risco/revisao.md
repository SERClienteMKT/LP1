# Revisão — Reclamação de paciente ajuda a prever processo: o estudo de Vanderbilt e a ouvidoria hospitalar como gestão de risco
Data: 2026-12-14 (2ª rodada, final)
Veredito: APROVADO

## 2ª rodada: conferência das correções

| Item | Situação |
|---|---|
| Obrigatória 1: "registradas pelo setor de relacionamento com o paciente" | Resolvida. Linha 43: "reclamações espontâneas de pacientes registradas na instituição". |
| Obrigatória 2: "Foi publicado" | Resolvida. Linha 39: "Foi publicada". |
| Rec. 1: "ações ou acordos antes do julgamento" | Resolvida (linha 56), fiel a "suits or pre-trial settlements". |
| Rec. 2: "Em muitos documentos" | Resolvida. Linha 107: "como o do HU-UFGD". A linha 109 passou a dizer "impacto financeiro", que confere com o trecho do PGR.STGQ.001. |
| Rec. 3: HCAHPS "até o ano fiscal 2026" | Resolvida. Linha 219: "no ano fiscal 2026". |
| Rec. 4: "Em uma frase" sobre dias/anos | Resolvida. Linha 89: "na nossa leitura...". |
| Rec. 5: "tende a acumular" | Resolvida (linha 59). |
| Rec. 6: FAQ que canibalizava o P3 e o B2 | Resolvida. Nova pergunta: "O que o sistema de ouvidoria precisa mostrar para usar as reclamações na gestão de risco?" (linha 281). A resposta tem recorte de risco, não copia o P3, não lista os critérios de compra e remete ao B2. Não faz afirmação de produto nem fala em "melhor". |
| Rec. 7: palavra-chave no 1º parágrafo | Resolvida. Linha 26: "pede à ouvidoria hospitalar". |
| Rec. 8: imagem repetida | Não aplicada. É opcional e não bloqueia. |
| schema.json | Bate com o texto. O FAQ 8 tem pergunta e resposta iguais às do artigo; o link virou texto ("no artigo sobre..."), o que é adequado para o JSON-LD. |

**Nada novo sem fonte.** O texto foi relido por inteiro. As mudanças só retiraram ou qualificaram afirmações. Não entrou número, caso, cliente, recurso de produto ou citação nova. As proibições absolutas continuam OK: não há ISO/SOC 2, Google SSO, "automaticamente", números do mock, concorrente, a ferramenta da Rede D'Or, os 2%/25% do VBP nem promessa de conformidade. Os dados da Rede D'Or seguem marcados como autodeclarados.

## Pendência antes de mudar o status para `pronto` (não bloqueia `revisado`)
- Linha 91: a Daniela aprova a frase marcada `[CITAÇÃO A VALIDAR COM A DANIELA] Sugestão: "..."`, e saem a marca e o "Sugestão:". Se ela não aprovar, a linha sai do texto. Do contrário, o gerador publica a marca como texto.
- Seguem valendo as pendências do brief: conferir a SERP no navegador e pedir que P3 e B2 passem a linkar este artigo.

## Fontes verificadas (1ª rodada, 2026-12-14; sem fonte nova na 2ª)
- https://news.vumc.org/reporter-archive/vanderbilt-team-outlines-malpractice-risk-in-jama/: OK. Data 14/06/2002; 645 médicos generalistas e especialistas; 6 anos; 10%→50%; 6%→~40%; 35,1 x 6,1 ("two or more suits or pre-trial settlements"); reclamações espontâneas + volume clínico + especialidade cirúrgica como preditores em conjunto.
- https://pubmed.ncbi.nlm.nih.gov/12052124/: não abre (cookies). Entra só como referência bibliográfica, e ela confere.
- https://www.rededorsaoluiz.com.br/sustentabilidade-2023/capital-social-e-de-relacionamento/nossos-pacientes/index.html: OK. 104.625 demandas; 79.687 reclamações; NPS 59/56/64; modelo consultivo quando o NPS cai.
- https://hcahpsonline.org/en/hcahps-and-hospital-vbp/: OK. Modificada em 17/12/2024; top-box; 8 dimensões no FY2026, 6 no FY2027–2029 e 9 no FY2030 com Care Coordination; sem 2% e sem 25%.
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm: OK. Art. 5º, II.
- PDF do PGR.STGQ.001 do HU-UFGD (2025–2027): documento e trecho "minimizar o impacto financeiro de ações legais e reclamações de ouvidoria" confirmados pela busca. O PDF não foi lido na íntegra.
- Links internos e âncoras (P3, B2, L1, C4): OK com o `slugify` de `blog-src/build.mjs`.
