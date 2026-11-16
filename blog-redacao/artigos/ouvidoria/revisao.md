# Revisão — Ouvidoria: o que é, para que serve e como estruturar uma ouvidoria eficiente
Data: 2026-11-16
Veredito: APROVADO COM AJUSTES MENORES

Nenhuma proibição absoluta foi violada. Não há ISO/SOC 2, Google SSO, IA "automática", número de cliente ou promessa de conformidade. A bio da Daniela está correta ("primeira", sem ano, sem PUC), e só aparecem Viracopos e Brasília. Todas as normas citadas foram confirmadas na fonte oficial. Há 1 ajuste obrigatório, de conta/fórmula. Status mantido em `otimizado`: depois da correção, o editor muda para `revisado`.

## Obrigatórias (bloqueiam publicação)

1. [linha 325] "Das 200, 12 foram reabertas: taxa de reabertura de 12 ÷ 200 × 100 = 6%." → A tabela (linha 318) define a taxa de reabertura como "reabertas ÷ **encerradas**", mas o exemplo divide pelas 200 **respondidas**. A fórmula do texto e a do exemplo não batem, num guia que se vende por "indicadores com fórmula". → Correção sugerida: "Das 200, 190 foram encerradas no mês e 12 delas foram reabertas: taxa de reabertura de 12 ÷ 190 × 100 ≈ 6,3%." Outra opção: dizer explicitamente que, no exemplo, todas as 200 foram encerradas ("As 200 foram encerradas; 12 foram reabertas: 12 ÷ 200 × 100 = 6%").

## Recomendadas

1. **Imagem `lp/assets/plataforma/feedback.png` (linha 85).** A tela mostra o nome "Daniela Fantinati" e um telefone completo no campo "Informações de Contato". → Trocar por uma tela com dados fictícios ou borrar o campo. Decisão da cliente.
2. **Palavra-chave no 1º parágrafo (linha 24).** O gerador trata a linha 24 como lede, e "o que é ouvidoria" só aparece no 2º parágrafo. A frase também é ambígua: "Você saiu da reunião com a diretoria responsável pela ouvidoria" dá a entender que a diretoria é a responsável. → Sugestão: "Você saiu da reunião com a diretoria como responsável pela ouvidoria. [...]". Se quiser a keyword no lede, mova para cá a frase "vale entender o que é ouvidoria de verdade".
3. **[linha 146]** "alterou a 4.860/2020 em pontos como a obrigatoriedade e a guarda dos dados de avaliação" → "obrigatoriedade" é vago. Na fonte (BCB), a 5.182/2024 ampliou o alcance às "demais instituições autorizadas" pelo BC, mudou regras de compartilhamento de ouvidoria entre cooperativas e passou a exigir o armazenamento eletrônico dos dados da avaliação por 5 anos (art. 18). → Sugestão: "ampliou o alcance às demais instituições autorizadas pelo Banco Central e mudou a guarda dos dados da avaliação de atendimento, sem mudar o prazo de 10 dias úteis."
4. **[linha 196]** "os formulários são customizados por segmento" → A home diz "Formulários personalizados [...] alinhados às necessidades da empresa". → Usar "os formulários são customizados para cada operação" ou só "customizados".
5. **[linha 114] Decreto 13.135/2026.** A informação está correta, mas o âmbito do decreto também inclui serviços financeiros, de pagamento e de crédito ofertados por meios digitais (art. 1º, parágrafo único) e depende dos critérios de cada regulador. → Opcional: "Nos setores regulados pelo Poder Executivo federal, conforme critérios de cada regulador, o SAC tem regras próprias [...]".
6. **schema.json: URLs sem barra final.** `@id` e `mainEntityOfPage` usam `https://www.sercliente.com/blog/ouvidoria`, mas o canonical do gerador é `/blog/ouvidoria/`. → Usar `/blog/ouvidoria/` (e `/blog/ouvidoria/#article`, `#howto`, `#faq`).
7. **schema.json na publicação.** O gerador só lê `schema.json` da mesma pasta do `.md`. Ao copiar para `content/blog/ouvidoria.md`, o `schema.json` não vai junto, e o `autoSchema` gera só BlogPosting + FAQPage, com `description` = `resumo`. O HowTo se perde. → O editor precisa decidir como levar o schema (avisar quem cuida do `build.mjs`).
8. **[linha 423]** "*Por Equipe S.E.R. Cliente. Atualizado em ...*" → O gerador só reconhece a linha de atualização se ela começar com `*Atualizado em` (build.mjs, l. 181). Do jeito que está, ela vira uma nota solta no fim. → Sugestão: "*Atualizado em 16 de novembro de 2026 por Equipe S.E.R. Cliente. Prazos e normas revisados a cada 12 meses ou quando houver nova regulamentação.*"
9. **[linha 152] H2** "Como estruturar uma ouvidoria eficiente, passo a passo?" → A pergunta fica truncada. Sugestão: "Como estruturar uma ouvidoria eficiente: passo a passo".
10. **[linha 54]** "Um caso bem tratado na ouvidoria raramente vira reclamação no Procon [...]" → É uma afirmação de frequência sem fonte. → "tende a não virar" ou "tem menos chance de virar".
11. **Alt da imagem do painel (linha 329).** A tela também mostra os status "Concluído" e "Reaberto". → Ou citar todos os status, ou trocar por "distribuição por status".

## Convenções do gerador (blog-src/README.md): OK
- Resposta rápida (cerca de 56 palavras), definição em negrito, notas em itálico (linhas 150 e 223), CTAs topo/meio/fim + citação, `## Perguntas frequentes` + `###`, `[IMAGEM: ... | alt: "..."]` com caminhos `lp/assets/` e `fotos/` (os três arquivos existem e são telas reais) e `*Sobre a S.E.R. Cliente:*`: todos conferidos contra o `build.mjs`.
- `meta_description` (152 caracteres) vira a description e é idêntica à do schema. O `resumo` (card/subtítulo) está ok.

## SEO/GEO: OK
Title com 51 caracteres e a keyword no início. H1 único. O H2 "O que é ouvidoria?" e o alt da linha 85 têm a keyword. Há FAQ com 8 perguntas, igual ao schema (FAQ e HowTo de 11 passos conferem com o texto). Os links internos são /blog/software-de-ouvidoria/ (2x), /blog/relatorio-de-ouvidoria/, /blog/metricas-de-cx/ e /blog/ouvidoria-em-saude/ (aceitos, serão publicados juntos), mais as 3 LPs. Há aviso informativo na seção regulatória. Não restam marcas `[A VERIFICAR]` nem `[CITAÇÃO A VALIDAR]`.

## Fontes verificadas
- https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/decreto/d13135.htm — OK. Decreto 13.135, de 9/10/2026, sobre o SAC. O art. 24 revoga o Decreto 11.034/2022. O texto não menciona ouvidoria, o que confirma "trata do SAC, não da ouvidoria".
- https://bvsms.saude.gov.br/bvs/saudelegis/ans/2013/res0323_03_04_2013.html — OK. O art. 1º, § 2º chama a ouvidoria de "unidade de segunda instância". O art. 3º, VI fixa até 7 dias úteis, com até 30 dias úteis pactuados em casos excepcionais ou complexos. O art. 8º trata das operadoras com menos de 20 mil beneficiários (representante institucional, sem unidade específica). A página não traz nota de revogação.
- https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolução CMN&numero=4860 — OK. A página é renderizada por JavaScript, então conferi o mesmo texto pela API do BCB. O art. 6º, § 2º fixa até 10 dias úteis, prorrogável "excepcionalmente e de forma justificada, uma única vez, por igual período", com prorrogações limitadas a 10% das demandas do mês e informação dos motivos ao demandante. A 5.182/2024 (em vigor desde 1/11/2024) não mexeu no prazo.
- https://tce.sp.gov.br/publicacoes/artigo-dia-nacional-ouvidor — OK. O artigo de Antonio Heiffig Junior (16/03/2022) diz "em 1986, foi criada a primeira Ouvidoria Pública, em Curitiba" e cita a ABO, fundada em 1995 em João Pessoa.
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm — OK. O art. 16 fixa 30 dias, prorrogável uma vez por igual período, com justificativa. O art. 1º, § 3º prevê aplicação subsidiária a serviços públicos prestados por particular.
- https://www.gov.br/ouvidorias/pt-br/cidadao/perguntas-frequentes — OK. A página diz que a manifestação anônima é aceita, "mas [...] não receberá um número de protocolo e nem receberá resposta". As definições dos 5 tipos de manifestação conferem com a adaptação do texto.
- Produto (index.html, lp/*): token sem login, relatório em 1 clique, alertas de recorrência e tendência, 30 minutos, CES/CSAT/NPS e IA que sugere estão confirmados. A única ressalva é "por segmento" (Recomendada 4).
