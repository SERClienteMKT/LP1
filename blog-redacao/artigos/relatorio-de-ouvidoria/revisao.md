# Revisão — Como fazer um relatório de ouvidoria (com modelo pronto)
Data: 2026-11-16 (revisão final, 2ª rodada)
Veredito: APROVADO

Status do artigo alterado para `revisado`.

## Obrigatórias da 1ª rodada: situação

1. **Citação `[CITAÇÃO A VALIDAR COM A DANIELA]`: resolvida.** O bloco foi removido e não sobrou nenhuma marca no texto.
2. **RN ANS 323/2013: resolvida.** A l.54 e a tabela agora seguem o art. 4º, VI e §1º do Saúde Legis, com link para a norma. Não há prazo em dias, e o `[A VERIFICAR]` saiu.
3. **Res. CMN 4.860/2020: confirmada.** Conferi o texto consolidado no LegisWeb (https://www.legisweb.com.br/legislacao/?id=403176):
   - art. 12, caput: o diretor responsável elabora relatório semestral, quantitativo e qualitativo, nas datas-base de 30/6 e 31/12;
   - parágrafo único: o relatório vai à auditoria interna, ao comitê de auditoria (quando constituído) e ao conselho de administração ou, na sua ausência, à diretoria;
   - art. 23: vigência em 1º/12/2020.

   A Res. CMN 5.182/2024 alterou outros artigos (2º, 5º e 18), mas não mexeu no art. 12. A l.53 está correta.
4. **CTA do meio: resolvido no gerador.** Com a correção do `build.mjs` (l.171–172), o card agora sai assim: "Quer as 9 seções preenchidas com os seus dados? Veja o relatório de conformidade em 1 clique numa demonstração gratuita.", com o botão "Agendar demo gratuita". O CTA do topo continua igual, com o botão "Agende uma demonstração gratuita da S.E.R. Cliente".
5. **Promessa de download: resolvida.** O title ficou "Relatório de Ouvidoria: Como Fazer, com Modelo" (46 caracteres). A meta tem 144 caracteres e não pede mais para baixar nada. As 9 seções no texto entregam o "modelo" prometido no H1.
6. **Links para /blog/ouvidoria/ e /blog/software-de-ouvidoria/: aceitos.** O coordenador informou que os três artigos serão publicados juntos.
7. **Meta description publicada: resolvida.** O `resumo` agora é igual à `meta_description` e contém a palavra-chave.
8. **`revisao_tecnica`: resolvido.** O campo foi removido.

## Conferido nesta rodada (nada quebrou)
- O Markdown continua dentro das convenções do README. Os itens novos são o link para o Saúde Legis e o texto do link da CGE-GO ("orientações e o modelo"). Não há marcas `[A VERIFICAR]`, `[A VALIDAR]` nem `[CITAÇÃO...]` remanescentes.
- schema.json: `description` igual à meta nova, `dateModified` 2026-11-16 e `keywords` completas.
- As recomendadas da 1ª rodada também foram aplicadas: "consolidação manual de planilhas", "A plataforma foi construída...", a coluna de gráfico da recorrência e a data no rodapé.

## Recomendada (não bloqueia)
- Com `capa: ""`, o hero usa a capa tipográfica, mas o `image` do schema.json continua `/lp/assets/plataforma/relatorios.png`. A tela é real e aparece no corpo do artigo, então pode ficar como está. Se preferir coerência total, apagar o `image` do schema ou definir a mesma capa.

## Fontes verificadas
- https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm — OK (art. 1º §3º, 14, II e 15)
- https://bvsms.saude.gov.br/bvs/saudelegis/ans/2013/res0323_03_04_2013.html — OK (art. 4º, VI e §1º)
- https://www.legisweb.com.br/legislacao/?id=403176 — OK (Res. CMN 4.860, art. 12 e art. 23, texto consolidado)
- https://www.compliasset.com/?p=10689 — a Res. CMN 5.182/2024 não altera o art. 12
- https://www.gov.br/ans/pt-br/arquivos/canais-de-atendimento/ouvidoria/REAOuvidorias_2025.pdf — o arquivo existe
- https://goias.gov.br/controladoria/wp-content/uploads/sites/31/2026/05/Orientacoes-Gerais-Para-Ouvidorias-Municipais-Rel-Gestao-1-1.pdf — existe (orientações da CGE-GO, 8 p.)
