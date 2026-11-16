# Revisão — Ouvidoria hospitalar e em saúde: guia para hospitais, clínicas e operadoras
Data: 2026-11-16
Veredito: APROVADO COM AJUSTES MENORES (os 4 itens obrigatórios bloqueiam a publicação até serem corrigidos; `status` continua `otimizado`)

Proibições absolutas: nenhuma violação. Não há ISO/SOC 2, Google SSO, "automaticamente", números do mock da LP, cliente não autorizado, crítica a concorrente nem promessa de conformidade. "Garante" aparece só como negação ("A ouvidoria não 'garante' acreditação"). Daniela: "primeira brasileira", sem ano e sem PUC.

## Obrigatórias (bloqueiam publicação)

1. **[A VERIFICAR] da RN 323 (linha 84).** Trecho: "[A VERIFICAR: confirmar na base de legislação da ANS se a RN 323/2013 segue vigente sem alterações relevantes em novembro de 2026.]"
   → Conferido. No Saúde Legis, a RN 323 não traz nota de alteração nem de revogação. A RN 623/2024 também não a revoga: o art. 28 revoga só a RN 395/2016 e o §1º do art. 92 da RN 489/2022. A RN 623 remete expressamente à RN 323 nos arts. 16 (caput e §5º) e 21. Ela entrou em vigor em 1º/7/2025 (art. 29), e o art. 16 atribui à ouvidoria a análise dos pedidos de reanálise do beneficiário.
   → **Correção:** apagar a marca e colocar no lugar: "A RN 323/2013 segue como norma-base da ouvidoria das operadoras. A [RN nº 623/2024](https://bvsms.saude.gov.br/bvs/saudelegis/ans/2024/res0623_19_12_2024.html), em vigor desde 1º de julho de 2025, revogou a RN 395/2016, mas não a RN 323, à qual remete expressamente. Pela RN 623, cabe à ouvidoria da operadora analisar os pedidos de reanálise das solicitações dos beneficiários (art. 16)." Incluir também o link da RN 623 na coluna "Fonte oficial" da matriz e no `citation` do schema.json.

2. **Imagem que não é relatório (linha 195).** `[IMAGEM: tela real de relatório da plataforma — fotos/plataforma-relatorio.png | alt: "Relatório de ouvidoria em saúde com evidências para acreditação ONA e JCI"]`
   → O arquivo mostra a tela "Início", a mesma do `lp/assets/plataforma/dashboard.png` usado na linha 112. Não é um relatório, e nada nele remete a ONA ou JCI. É o mesmo erro que o editor já corrigiu na imagem de SLA.
   → **Correção:** trocar por `lp/assets/plataforma/relatorios.png`, que mostra o relatório real por subassunto, local, manifestante e origem. Alt honesto e com a palavra-chave (hoje nenhum alt tem "ouvidoria hospitalar"): `alt: "Relatório de ouvidoria hospitalar por assunto, local, manifestante e canal de origem"`.

3. **ONA (linha 167).** Trecho: "a ONA publicou o novo Manual Brasileiro de Acreditação [...] (OPSS 2026). Segundo a cobertura do lançamento [medicinasa], a nova edição coloca a jornada, a experiência e a segurança do paciente no centro da avaliação."
   → A matéria linkada (Medicina S/A, 02/12/2025) fala do lançamento como evento futuro ("lança, no próximo dia 9 de dezembro") e usa o nome "Manual OPSS 2026". Segundo ela, a jornada do paciente fica no centro, e experiência e segurança do paciente são o eixo **da Seção 2**.
   → **Correção:** linkar a matéria do dia do lançamento (https://www.saudebusiness.com/hospitais/ona-divulga-hoje-o-manual-opss-2026/, 09/12/2025) e reescrever assim: "a ONA lançou em dezembro de 2025 o Manual OPSS 2026. Segundo a cobertura da imprensa especializada, a nova edição coloca a jornada do paciente no centro da acreditação e tem a experiência e a segurança do paciente como eixo da Seção 2." A home do ona.org.br não menciona o manual. Se houver página oficial dele, prefira esse link.

4. **Convenção do gerador: checklist (linhas 182–191).** O formato `- [ ] Os canais...` não está no README. O `build.mjs` transforma cada linha em `<li>` e mostra "[ ]" como texto literal.
   → **Correção:** usar lista simples (`- Os canais estão divulgados...`) e manter a frase "Se você marcou menos de sete itens..." como "Se faltam mais de três itens...", ou outra redação equivalente.

## Recomendadas

- **Linha 304.** `*Por Equipe S.E.R. Cliente. Atualizado em...*`: o gerador só preenche a data de atualização quando o parágrafo começa com `*Atualizado em`. Do jeito que está, a linha vira uma nota solta no fim. Sugestão: `*Atualizado em 15 de novembro de 2026 pela Equipe S.E.R. Cliente. Normas consultadas em novembro de 2026; ...*`. As demais convenções estão OK: resposta rápida, definição em negrito, notas em itálico, CTAs topo/meio/fim com citação logo abaixo, cta-fim fechado por `---`, FAQ com `###`, `*Sobre a S.E.R. Cliente:*` e `capa: ""` (capa tipográfica).
- **RN 323, art. 8º (linha 84).** Completar: a dispensa vale também para operadoras exclusivamente odontológicas com 20 mil a 100 mil beneficiários. Também é mais preciso citar "art. 4º, VI e §1º" para o relatório anual enviado à ANS ao fim do ano civil.
- **Imagem da linha 112.** A tela mostra o tenant "Universidade St. Maryland" num artigo de saúde. É uma tela real, mas destoa do segmento. Se existir captura com um tenant genérico ou de saúde, prefira essa.
- **Links internos.** `/blog/sistema-de-ouvidoria-hospitalar/` (status `otimizado`) e `/blog/software-de-ouvidoria/` (`revisado`) precisam estar publicados antes deste artigo ou junto com ele. Caso contrário, os links dão 404.
- **OuvSUS (linha 88).** A página oficial não diz que a rede é "coordenada pelo Ministério da Saúde"; diz que o OuvSUS "busca ampliar e consolidar a Rede de Ouvidorias do SUS". Sugestão: "o Ministério da Saúde mantém a Ouvidoria-Geral do SUS (OuvSUS), pelo Disque 136 e por formulário na internet".
- **schema.json.** Bate com o texto: 8 FAQs idênticas, HowTo com as 7 etapas, headline e description iguais. Atualizar `dateModified` depois das correções e acrescentar a RN 623 (e, opcionalmente, OuvSUS e ONA) em `citation`.
- **Decreto 11.034/2022.** Não aparece no artigo nem no brief. O brief cita apenas o "decreto de competências do DOGES", que é outro ato. Não há ação aqui. Para pautas futuras sobre SAC: o Decreto 11.034/2022 foi revogado pelo Decreto 13.135, de 9/10/2026 (art. 24, conferido no Planalto), publicado no DOU em 13/10/2026.

## SEO/GEO
- Title com 60 caracteres e a palavra-chave no início. Meta description com 155 caracteres (no limite). Palavra-chave no H1, na resposta rápida, no 1º parágrafo e no H2 "O que é ouvidoria hospitalar". Falta no alt (ver obrigatória 2).
- Resposta rápida com cerca de 54 palavras. FAQ com 8 perguntas. 5 links internos (LP saúde x3, B1, B2). 6 fontes externas de autoridade. Aviso informativo presente nas seções regulatória e de LGPD.
- Contas conferidas: (84 ÷ 12.000) × 1.000 = 7; 68 ÷ 80 = 85%; 18 ÷ 40 = 45%. Definições de NPS e CSAT corretas.

## Fontes verificadas
- https://bvsms.saude.gov.br/bvs/saudelegis/ans/2013/res0323_03_04_2013.html — OK. Conferidos art. 1º §2º (2ª instância), art. 3º VI (7 dias úteis; até 30 em casos excepcionais, pactuados e justificados), art. 4º VI e §1º (relatório anual à ANS), art. 8º (<20 mil beneficiários). Sem notas de alteração ou revogação.
- https://bvsms.saude.gov.br/bvs/saudelegis/ans/2024/res0623_19_12_2024.html — OK. Art. 28 revoga só a RN 395/2016 e o §1º do art. 92 da RN 489/2022. Vigência em 1º/7/2025 (art. 29). Remete à RN 323 nos arts. 16 e 21.
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm — OK. Conferidos art. 1º §1º e §3º, arts. 13, 14, 15 e 16 (30 dias, prorrogável uma vez por igual período). Sem alteração nesses artigos.
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm — OK (art. 5º, II; art. 11).
- https://www.gov.br/saude/pt-br/canais-de-atendimento/ouvsus — OK. Disque 136 e formulário web confirmados. Ver recomendação sobre "coordenada".
- https://medicinasa.com.br/manual-opss-2026/ — PROBLEMA: matéria anterior ao lançamento e com ênfase diferente (obrigatória 3).
- https://www.saudebusiness.com/hospitais/ona-divulga-hoje-o-manual-opss-2026/ — OK (09/12/2025, lançamento do Manual OPSS 2026). É o substituto sugerido.
- https://www.ona.org.br/ — carrega, mas não menciona o OPSS 2026.
- https://jointcommissioninternational.org/resources/news/2024/07/jci-publishes-8th-edition-of-international-accreditation-standards — redireciona (301) para jointcommission.org/en/..., que respondeu 403 à ferramenta. Conteúdo não reconferido nesta revisão. Abrir no navegador para confirmar jul/2024 e a vigência em 1º/1/2025, e atualizar o link para a URL final.
- https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/decreto/d13135.htm — OK. Art. 24 revoga o Decreto 11.034/2022.
