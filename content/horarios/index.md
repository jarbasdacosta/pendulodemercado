---
title: "🕐 Quando este site atualiza"
---

*Lido do agendamento do próprio servidor em 11/12/2026 19:07.*


Esta página não é escrita à mão. Ela é **lida do agendamento do servidor** toda vez que o
site é publicado. Uma lista de horários digitada à mão envelhece na primeira mudança e
passa a mentir para quem a lê; esta está certa por construção.

Os horários são de Brasília. Nenhuma destas rotinas depende de alguém estar olhando.

As rotinas estão separadas por **cadência**, e essa separação também é lida do
agendamento: o que roda em todo pregão em hora marcada, o que acompanha o mercado ao longo
do dia, o que fica tentando até a fonte responder, o que roda todo dia e o que roda uma vez
por semana ou por mês. Uma rotina nova entra no grupo certo sozinha — não há lista escrita
à mão para envelhecer.

A diferença entre os dois grupos de "a cada poucos minutos" importa: um repete porque o
**preço** muda, o outro porque a **fonte** ainda não respondeu.

## Todo pregão, em hora marcada

O que acontece em todo dia útil, sempre no mesmo horário. É daqui que vem o número que você lê nas páginas do dia.

| horário | o que roda |
|---|---|
| dias úteis, 06h10 | **Arquivamento do Boletim Diário** — A B3 mantém só os últimos ~21 pregões no ar. O que não for guardado some. Esta rodada guarda o pregão anterior, já fechado. |
| dias úteis, 06h30 | **Índices da B3** — Guarda o comportamento do dia dos 34 índices — Ibovespa, IFIX, setoriais, small e mid cap. Eles não vêm prontos no boletim: cada um exige uma requisição própria e vira uma linha do dia. |
| dias úteis, 07h05 | **Negócios tick a tick da B3** — Arquiva as barras de um minuto dos índices a partir dos negócios individuais que a B3 publica em arquivo fechado, com hora até o milissegundo. É fonte primária: não depende do feed da corretora e não desaparece quando o MetaTrader para. |
| dias úteis, 15h05 | **PTAX de fechamento** — O Banco Central consulta o mercado em quatro janelas (10h, 11h, 12h e 13h) e divulga a PTAX de fechamento por volta das 13h10. Esta rodada publica o dólar do dia às 13h20, sem esperar a rodada das 19h. Atraso do BC acontece: se a taxa ainda não estiver publicada, o valor do dia entra na rodada diária. |
| dias úteis, 18h25 | **Fechamento do intradiário** — A última barra do pregão só é entregue completa por volta das 18h20. Esta rodada fecha o dia e dispara o aviso. |
| dias úteis, 18h45 | **Cálculo do ζ** — Calcula o ζ dos pregões que faltam, no diário e em velas de 15 minutos, e refaz as duas páginas de estudo do sinal. Roda entre o fechamento e a publicação, para o número do dia entrar na rodada das 19h. |
| dias úteis, 18h45 | **limpeza_m15_noite_v1.py** — Limpeza noturna da grade M15 do MT5, com aviso só quando houve o que limpar. |
| dias úteis, 19h00 | **Rodada diária** — Refaz todas as páginas do dia e dispara o aviso diário. Roda às 19h, antes de a B3 publicar o boletim — por isso existe o vigia abaixo. Ao terminar, por volta das 19h07, dispara a leitura LPPL papel a papel, que leva cerca de 25 minutos e republica a página do LPPL por volta das 19h35. |
| dias úteis, 19h30 | **Resumo do dia** — Fecha o resumo e envia. |
| dias úteis, 19h40 | **Varredura de omissões** — Compara o que cada rodada escreveu com o que ela sempre escreve, e avisa quando alguma coisa deixa de sair sem dar erro. |
| dias úteis, 19h50 | **Série do Ibovespa** — Estende a série diária do Ibovespa com o pregão que acabou de fechar, vindo da corretora. É a série que os estudos leem. Confere antes se as duas fontes ainda batem e não grava nada se divergirem: série contaminada não se percebe, série atrasada sim. |
| dias úteis, 20h20 | **Setups** — Testa e republica as páginas dos setups. |
| dias úteis, 21h15 | **Velas de uma hora** — Monta as velas de uma hora a partir das de um minuto que a corretora entrega. A conferência ignora a última vela, que é parcial por construção — era isso que fazia esta rotina parecer parada. |


## Ao longo do pregão, de poucos em poucos minutos

Estas acompanham o mercado enquanto ele negocia. Repetem porque o **preço** muda, não porque a rodada anterior falhou.

| horário | o que roda |
|---|---|
| dias úteis, a cada 15 min, das 10h00 às 17h45 | **Sinal intradiário** — Recalcula o sinal com a última barra fechada e republica a página do dia. |
| dias úteis, a cada 15 min, das 10h02 às 18h47 | **Monitor** — Acompanha o estado do sistema durante o pregão. |
| dias úteis, a cada 5 min, das 13h00 às 14h55 | **vigia_ptax_v1.py** — O PROBLEMA, MEDIDO TRÊS VEZES. A rodada `run.sh ptax` roda às 13:20, uma vez, e desiste. |


## Todo pregão, tentando até a fonte responder

Estas não têm hora de entrega — têm hora de tentativa. Dependem de um dado que vem de fora (a B3, o GitHub) e que pode ainda não estar pronto. Enquanto não está, não escrevem nada e tentam de novo mais tarde. Por isso aparecem com vários horários: é a mesma rotina insistindo, não várias rotinas diferentes.

| horário | o que roda |
|---|---|
| dias úteis, a cada 30 min, das 05h10 às 08h40 | **Capital estrangeiro** — Busca o relatório de fluxo da B3, que sai com dois dias de atraso, e republica a página de capital estrangeiro quando há dado novo. Sem dado novo, não publica nada. |
| dias úteis, a cada 15 min, das 09h00 às 18h45 | **Vigia do feed de preços** — Confere se o feed está chegando. |
| dias úteis, 12h10 | **Capital estrangeiro** — Busca o relatório de fluxo da B3, que sai com dois dias de atraso, e republica a página de capital estrangeiro quando há dado novo. Sem dado novo, não publica nada. |
| dias úteis, a cada 2 min, das 18h00 às 19h58 | **vigia_serie_setups_v1.py** — Dispara a rodada dos setups assim que a série de 1 minuto do pregão chega do MT5. |
| dias úteis, a cada 2 min, das 20h00 às 20h18 | **vigia_serie_setups_v1.py** — Dispara a rodada dos setups assim que a série de 1 minuto do pregão chega do MT5. |


## Todos os dias, fim de semana incluído

Vigilância e documentação. Não dependem de haver pregão.

| horário | o que roda |
|---|---|
| todo dia, a cada 20 min, das 06h00 às 21h40 | **Vigia da publicação** — O site é construído e publicado em dois passos, e o segundo falha de vez em quando do lado do GitHub. Sem isto, o site seguiria mostrando o conteúdo do dia anterior sem avisar ninguém. |
| todo dia, 08h40 | **conserto_acervo_v1.py** — POR QUE EXISTE (FILA #0206, 07/12/2026). Em dois dias foram consertados À MÃO 34 arquivos do acervo, colando comando por comando: medir, baixar num rascunho, comparar, trocar com cópia, medir de novo. |
| todo dia, 18h50 | **Documentação do sistema** — Refaz esta página e os dois inventários (scripts e dados) a partir do próprio servidor. Documentação lida do sistema não envelhece; lista digitada à mão envelhece na primeira mudança. |
| todo dia, 19h45 | **Publicação do Pêndulo** — Envia ao GitHub as páginas que a rodada das 19h gerou. Tem horário próprio desde 25/11/2026: antes ela saía no fim da rodada dos setups, e o site do Pêndulo esperava meia hora sem precisar. |
| todo dia, 20h40 | **Inventário dos dados** — Confere as séries do acervo — preços, boletins da B3, fluxo — e avisa quando alguma para de atualizar. O atraso é medido em pregões, então feriado não conta como falha. |


## Uma vez por semana

Cálculos que se movem devagar: refazer todo dia mostraria a mesma figura. Três rotinas aparecem aqui e também mais acima — o arquivamento do boletim, os índices da B3 e os setups. Não é repetição: em dia útil elas fazem o pregão do dia, e no fim de semana fazem uma varredura mais funda, que recupera o que ficou faltando na semana.

| horário | o que roda |
|---|---|
| dia 2-6, a cada 60 min, das 00h10 às 05h10 | **Vigia do Boletim Diário da B3** — Sonda a B3 depois do fechamento e, assim que o boletim do pregão sai, refaz as páginas que dependem dele (juros, inflação e câmbio, agro, posicionamento, aluguel e ADRs) e republica. Para no primeiro sucesso do dia. |
| domingos, 02h00 | **Arquivamento do Boletim Diário** — A B3 mantém só os últimos ~21 pregões no ar. O que não for guardado some. Esta rodada guarda o pregão anterior, já fechado. |
| domingos, 04h40 | **limpeza_semanal_v1.sh** — SÓ MEXE NO QUE VOLTA SOZINHO: cache de pacote (apt-get clean) e bytecode do Python (__pycache__). Nenhum dos dois é lido como conteúdo por serviço nenhum, e os dois se refazem na próxima vez que forem precisos. |
| dia 2-6, 06h15 | **Série do Ibovespa** — Estende a série diária do Ibovespa com o pregão que acabou de fechar, vindo da corretora. É a série que os estudos leem. Confere antes se as duas fontes ainda batem e não grava nada se divergirem: série contaminada não se percebe, série atrasada sim. |
| dia 1-6, a cada 20 min, das 06h25 às 06h45 | **Vigia do Boletim Diário da B3** — Sonda a B3 depois do fechamento e, assim que o boletim do pregão sai, refaz as páginas que dependem dele (juros, inflação e câmbio, agro, posicionamento, aluguel e ADRs) e republica. Para no primeiro sucesso do dia. |
| domingos, 06h30 | **Limpeza de arquivos antigos** — Apaga da pasta de saída do sistema os arquivos `*.png` com mais de 30 dias. É rotina de espaço, não de dados: roda com o mercado fechado e não alcança o conteúdo publicado, que fica no repositório do site. |
| domingos, 07h00 | **Índices da B3** — Guarda o comportamento do dia dos 34 índices — Ibovespa, IFIX, setoriais, small e mid cap. Eles não vêm prontos no boletim: cada um exige uma requisição própria e vira uma linha do dia. |
| domingos, 07h13 | **Séries longas ajustadas** — Reconstrói o ajuste por proventos da série histórica da B3, na ordem obrigatória dos seis passos — trocar a ordem faz os ajustes contarem duas vezes. |
| sábados, 07h15 | **Ofertas na CVM** — Atualiza a página de ofertas públicas com os registros da CVM e publica só quando algo mudou. |
| dia 1-6, 07h15 | **Vigia do Boletim Diário da B3** — Sonda a B3 depois do fechamento e, assim que o boletim do pregão sai, refaz as páginas que dependem dele (juros, inflação e câmbio, agro, posicionamento, aluguel e ADRs) e republica. Para no primeiro sucesso do dia. |
| dia 2-6, 07h37 | **atualizar_cotahist_diario.sh** — POR QUE EXISTE: o cotahist.py só baixava quando alguém rodava à mão, e ele pula ano que já está no banco. |
| dia 2-6, 08h17 | **Fundamentos (balanços e múltiplos)** — Confere se a CVM publicou balanço novo, refaz o modelo de Fleuriet e o medidor de alavancagem e recalcula os múltiplos com a cotação do pregão anterior, que o COTAHIST da B3 entrega às 07h37. No domingo roda de novo depois que a CVM atualiza o arquivo semanal de balanços. |
| fins de semana, 09h00 | **Publicação do Pêndulo** — Envia ao GitHub as páginas que a rodada das 19h gerou. Tem horário próprio desde 25/11/2026: antes ela saía no fim da rodada dos setups, e o site do Pêndulo esperava meia hora sem precisar. |
| domingos, 09h17 | **Fundamentos (balanços e múltiplos)** — Confere se a CVM publicou balanço novo, refaz o modelo de Fleuriet e o medidor de alavancagem e recalcula os múltiplos com a cotação do pregão anterior, que o COTAHIST da B3 entrega às 07h37. No domingo roda de novo depois que a CVM atualiza o arquivo semanal de balanços. |
| sextas, 19h40 | **Setups** — Testa e republica as páginas dos setups. |
| sextas, 21h10 | **Espectro wavelet** — Recalcula a decomposição em frequências dos últimos 504 pregões e refaz a página do espectro. Roda na sexta à noite, bem depois do fechamento, para a figura estar pronta antes do fim de semana. Só uma vez por semana porque as frequências do mercado se movem devagar: refazer isso todo dia mostraria a mesma figura. |


## Uma vez por mês

Manutenção, com o mercado fechado.

| horário | o que roda |
|---|---|
| todo dia 1 do mês, 07h00 | **Compactação do repositório** — Mensal, com o mercado fechado. |


## Como o Boletim Diário da B3 chega — e por que isso decide tudo

A B3 **não publica o boletim de uma vez.** Ela abre as tabelas durante a noite e vai
acrescentando linhas. Medido na noite do pregão de 19/11/2026, sondando a própria fonte:

| hora da sondagem | negócios no boletim de derivativos |
|---|---|
| 18h50 | 518 linhas |
| 19h10 | 648 linhas |
| 19h40 | 776 linhas |
| 20h10 | 783 linhas — para de crescer |

E a tabela de **posições em aberto** do mercado à vista ficou em **zero a noite inteira**:
apareceu com 46.564 linhas só às 06h25 da manhã seguinte.

<!-- MARCA_HORARIOS_BOLETIM_MADRUGADA_V1 -->
**É isso que explica o desenho do vigia.** Ele sonda de hora em hora na madrugada (de 0h10
a 5h10) e de novo às 6h25, 6h45 e 7h15, e só grava quando encontra o boletim **completo** — nunca
pela metade. O motivo é que o arquivador pula um pregão cujo arquivo já existe: se gravasse
às 19h10, aquele pregão ficaria com 135 negócios a menos **para sempre**, e a B3 só mantém
os últimos ~21 pregões no ar. Não haveria como voltar e consertar.

O que isso significa na prática, para quem lê os números:

- **Às 19h** sai a rodada diária, com o preço e o sinal do pregão que acabou. Esses não
  dependem do boletim e estão certos desde a noite.
- **De madrugada, entre 2h e 3h**, quando a B3 termina de publicar as posições em aberto, o
  boletim é arquivado inteiro e as páginas que dependem dele são refeitas e publicadas na
  hora — juros, derivativos, aluguel, Agro e café inclusive. Medido: 02h10 no pregão de
  04/12/2026 e 03h10 no de 07/12/2026.
- **Às 6h25, 6h45 e 7h15** há mais três sondagens, para o dia em que a B3 atrasa: o
  boletim do pregão de 17/11/2026 só entrou às 11h27 do dia seguinte.
- **Às 8h40** o conserto do acervo confere de novo as tabelas que vieram ralas; quando a B3
  as completa, ele troca o arquivo e republica as páginas.
- **À noite não há sondagem.** Medido em 08/12/2026: em 16 pregões, nenhuma das 11
  sondagens entre 18h50 e 23h40 achou o boletim, e elas saíram da agenda.

Então uma página de mercado aberta às 20h pode estar mostrando o pregão anterior. Isso não
é atraso do site: é o momento em que o dado passa a existir. **Toda página diz a data e a
hora do dado que mostra** — é por ela que se confere, nunca pelo horário em que você abriu
a página.

## O que cada página espera

- **Páginas de mercado** (juros, inflação e câmbio, agro, posicionamento, aluguel, ADRs):
  dependem do Boletim Diário da B3. São refeitas pelo vigia, na noite do próprio pregão.
- **Posição dos fundos nas commodities** (CFTC, nas páginas do agro): a CFTC publica às
  15h30 de Nova York, 17h30 de Brasília (16h30 entre março e novembro, no horário de verão
  americano), e o dado entra na rodada das 19h do mesmo dia. Até dezembro de 2026 era um
  relatório por semana, na sexta, com a posição de terça; a CFTC anunciou dois por semana
  (quarta e sexta). Cada relatório diz a data da posição.
- **Páginas do sinal** (diário, intradiário, amplitude, gráficos): dependem do preço do
  índice, que chega ao longo do pregão. São refeitas a cada 15 minutos durante o dia.
- **Páginas de estudo** (setups, espectro): mudam devagar e têm rodada própria.

## O que não tem horário

Nem tudo aqui é rotina, e esta página não ficaria honesta fingindo que é. Os estudos — a
concordância entre o ζ diário e o intradiário, o comportamento do ζ no teto da escala, os
testes de setup — são recalculados **quando há motivo**: uma amostra nova que pode mudar o
resultado, um erro encontrado, uma pergunta nova. Não aparecem nas tabelas acima porque
não têm agendamento, e inventar um horário para eles seria escrever uma data falsa.

Como saber de quando é o número de uma página assim: **ela própria diz.** Todo dado
publicado neste site carrega a data e a hora em que foi medido. Se uma página não aparece
nas tabelas desta, a data está no texto dela.

---

*Página gerada automaticamente a partir do agendamento do servidor.*
