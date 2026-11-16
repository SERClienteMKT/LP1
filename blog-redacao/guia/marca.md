# Guia de marca para o blog — S.E.R. Cliente

**Todo agente lê este arquivo antes de escrever, revisar ou sugerir qualquer coisa.**
Fonte da verdade sobre o produto: `index.html` e `lp/*/index.html` deste repositório. Na dúvida, confira lá — nunca invente recurso.

## Quem somos

- **Nome:** S.E.R. Cliente (com pontos e espaço). Em URL/hashtag: `sercliente`. Site: https://www.sercliente.com
- **O que é:** plataforma SaaS de **gestão de feedbacks e ouvidoria**, "da escuta à resolução". Ocupa o espaço entre a ouvidoria tradicional e a gestão estratégica de CX, com foco em operação e decisão.
- **Pilares:** conceitos de Experiência do Cliente + princípios de Qualidade Total + Inteligência Artificial.
- **Método S.E.R.:** **S**aber (canal acessível, captura multicanal) → **E**ntender (análise profunda, causa-raiz, IA) → **R**esolver e Responder (ação, resposta, prevenção de recorrência).
- **Ideia-força:** reclamações, sugestões e elogios são "consultoria gratuita" — insumo para melhorar processos, não incômodo.

## Recursos que podemos citar (confirmados na LP)

- Formulários customizados; multicanal (e-mail, formulário, link/QR code, presencial, telefone)
- Código de acompanhamento (protocolo) único por relato; cliente acompanha por link com token, **sem login**
- SLA configurável por tipo/criticidade, com alertas antes do vencimento
- IA que **analisa e sugere** respostas contextualizadas e personalizadas, apoia o tratamento e os relatórios executivos
- Ferramentas de Qualidade Total; análise de causa-raiz; alertas de recorrência e tendência
- Dashboard executivo e gerencial; multiunidade com visão consolidada
- Relatório de conformidade "em 1 clique", com análise comentada por IA; exportação xls, ppt e BI
- CES, CSAT e NPS integrados e coletados após a resolução
- Perfis e permissões configuráveis; desktop e mobile; SaaS em nuvem; API de integração
- LGPD e rastreabilidade completa (trilha de auditoria)
- "Tempo até começar a usar: 30 minutos" (comparativo da LP de saúde)

## Segmentos e LPs (para links internos)

| Segmento | URL | Público |
|---|---|---|
| Geral | https://www.sercliente.com/ | ouvidoria, CX, qualidade, diretoria |
| Saúde | https://www.sercliente.com/lp/saude/ | hospitais, clínicas, centros médicos, operadoras (pacientes e beneficiários; ONA, JCI, ANS) |
| Rodovias | https://www.sercliente.com/lp/rodovias/ | concessionárias de rodovias (usuários; ANTT/agências) |
| Universidades | https://www.sercliente.com/lp/universidades/ | universidades e faculdades (alunos; MEC/CPA) |

Clientes citados publicamente na home (depoimentos): Aeroporto Internacional de Viracopos, Aeroporto Internacional de Brasília, ITA Frotas. Não citar outros clientes sem autorização.

## Daniela Fantinati — fundadora e CEO

Pode usar:
- Mais de 20 anos conectando estratégia, cultura e resultados em Experiência do Cliente
- Trajetória nos setores governamental, educação, óleo & gás e aviação civil, liderando ouvidoria, sucesso do cliente e estratégias de CX
- CX Strategy pela Columbia Business School; Strategic Marketing Management pela Ohio University
- Autora do e-book *CX do Zero*; coautora de *Experiência do Cliente na Teoria e Muita Prática*, *Mulheres na Aviação* e *Pérolas de Gestão*
- **Primeira** brasileira reconhecida como CX Professional of the Year pela Centricity World Series
- Profissional de Sucesso e Experiência do Cliente pela CSX Week Brasil

Não pode:
- Citar PUC-Campinas
- Dizer "**única** brasileira" (é "**primeira**")
- Colocar ano nos prêmios
- Dizer que a experiência dela é "no setor da saúde/educação" de forma específica
- Inventar citações dela. Frases atribuídas à Daniela são **marcadas como `[CITAÇÃO A VALIDAR COM A DANIELA]`** até ela aprovar
- Gerar ou editar imagens dela com IA. Só fotos reais (em `lp/assets/dani/` e `fotos/dani-*`)

## Proibições absolutas (o revisor reprova se aparecer)

1. **ISO 27001, SOC 2** ou qualquer certificação de segurança — a S.E.R. Cliente **não tem**. Fale apenas de LGPD, rastreabilidade, perfis de acesso e nuvem segura.
2. **Google SSO / login com Google.** Login corporativo é só via **Microsoft Active Directory**.
3. Dizer que a IA faz algo "**automaticamente**" (categorização, resposta). Use "IA que analisa e sugere", "resposta customizada", "apoia o time".
4. Números, percentuais ou resultados de clientes sem fonte verificável. Os números do mock da LP (612 manifestações, 96% no prazo, NPS 68) são **ilustrativos** — nunca usar como resultado real.
5. Mockups ou telas inventadas da plataforma. Imagens do produto só de `lp/assets/plataforma/` e `fotos/plataforma-*`.
6. Falar mal de concorrente por nome, ou afirmar algo sobre concorrente sem fonte pública.
7. Prometer conformidade jurídica ("garante conformidade com a lei X"). Use "apoia", "facilita a evidência", e inclua o aviso de conteúdo informativo em temas regulatórios.

## Voz e tom

- **Especialista e acessível.** Fala como quem viveu a operação de ouvidoria por dentro ("construída por quem vivia o problema"), não como consultoria distante.
- **Concreta.** Exemplo real de operação > conceito abstrato. Mostre a dor do dia a dia: planilha em 8 unidades, prazo perdido em e-mail compartilhado, visita de acreditação em 30 dias, a mesma reclamação pela 3ª vez.
- **Positiva sobre feedback.** Reclamação é oportunidade, não ameaça.
- **Português do Brasil**, frases curtas, voz ativa, sem anglicismo desnecessário (quando usar sigla em inglês — NPS, CSAT, CES, SLA, CX — explique na primeira menção).
- Evitar: jargão vazio ("disruptivo", "revolucionário", "solução 360°"), exagero ("o melhor do mercado"), clickbait que o texto não entrega.
- Termos preferidos: "manifestação" (reclamação, sugestão, elogio, solicitação, denúncia), "tratativa", "causa-raiz", "voz do cliente", "voz do paciente/usuário/aluno".

## CTA padrão

- Primário: **Agendar Demo Gratuita** → LP do segmento correspondente (ou home) com UTM.
- Formulários novos sempre postam em `/api/submit-lead` (ver memória do projeto); o blog não cria fluxo de lead paralelo.
