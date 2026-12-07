---
title: "🔎 Auditoria"
date: 2026-12-07
pregao: 2026-12-04
description: "O que foi conferido, contra qual fonte e quando — medido na hora, tabela por tabela e página por página"
tags: [integridade]
---

*Pregão conferido: **04/12/2026**, com 65 tabelas no acervo · página gerada em 07/12/2026 14:17*

O pregão conferido é o último **fechado e arquivado inteiro**, não o de hoje: enquanto o dia corre, só algumas tabelas estão gravadas, e conferir um dia pela metade produziria alarme falso.

Esta página não declara que o site está correto. Ela **mede** e escreve o resultado, inclusive quando o resultado é ruim. Cada número abaixo vem de uma contagem feita agora, contra a fonte que a própria B3 publica.

## Resumo

| o que | situação |
|---|---|
| Tabelas do boletim conferidas | **59** de 65 guardadas |
| Tabelas incompletas | **nenhuma** |
| Tabelas sem alvo publicado pela B3 | 6 — não há como conferir |
| Pregão com sinal de que aconteceu | sim |
| Tabelas com conteúdo fora da curva | nenhuma |
| Páginas publicadas | 399 |
| Conferências cruzadas das páginas | 70 certas, nenhuma divergência |
| Página escrita mais recentemente | 07/12 14:15 |
| Páginas sem data no cabeçalho | 6 — cegas para a conferência de dado |

## 1 · Acervo do boletim diário

A B3 publica, no próprio boletim, a lista de tickers de cada tabela. Essa lista é o alvo: baixou certo quando todo ticker declarado aparece no que chegou. É a mesma ideia usada nos feriados, onde o alvo é o `WdrwlDays` que ela publica por contrato.

A conferência é por **conjunto**, não por contagem de linhas: várias tabelas trazem muitas linhas para o mesmo ticker. Ticker faltando é fatia da tabela que nunca chegou — foi assim que a tabela de negócios de ações ficou semanas com 22 mil tickers ausentes sem ninguém notar. O que isto **não** prova é que todas as linhas de cada ticker vieram: com o que a B3 publica, cobertura de conjunto é o teto do que dá para afirmar.

### Completas (59)

Bateram exatamente com o alvo da B3. As incompletas estão acima e não se repetem aqui.

| tabela | linhas | tickers obtidos | declarados pela B3 |
|---|---:|---:|---:|
| `AnalyticalFramework2` | 459 | 459 | 459 |
| `BTBLendingOpenPosition` | 2.974 | 1.054 | 1.054 |
| `BTBLoanBalance` | 4.757 | 1.661 | 1.661 |
| `BTBTrade` | 50.366 | 552 | 552 |
| `CNLDistrionCoffeLocation` | 1 | 1 | 1 |
| `CNLHarvestCoffeApprov` | 1 | 1 | 1 |
| `CNLValidLotsSettle` | 1 | 1 | 1 |
| `COEInventory` | 1 | 1 | 1 |
| `COERegistration` | 1 | 1 | 1 |
| `ConsolidatedRecords` | 229.741 | 229.741 | 229.741 |
| `ConsolidatedTradesDerivatives` | 7.419 | 7.419 | 7.419 |
| `ConsolidatedTradesDerivativesAfter` | 53 | 53 | 53 |
| `ConsolidatedTradesEquities` | 65.771 | 65.771 | 65.771 |
| `ConsolidatedTradesRVAfter` | 311 | 311 | 311 |
| `Custody` | 57 | 57 | 57 |
| `DailyAverageDerivatives2` | 9 | 9 | 9 |
| `DailyAverageStocks` | 9 | 9 | 9 |
| `DeadlineDepositSecurities` | 18 | 18 | 18 |
| `DebenturesBusiness` | 80 | 80 | 80 |
| `DerivativesMtM` | 5 | 5 | 5 |
| `DerivativesOperation2` | 85 | 85 | 85 |
| `DistrionCoffeLocation` | 17 | 17 | 17 |
| `EconomicIndicators` | 211 | 64 | 64 |
| `EletronicTerm` | 1 | 1 | 1 |
| `FlexibleOptions` | 839 | 114 | 114 |
| `Forward` | 5 | 5 | 5 |
| `ForwardMarket` | 113 | 60 | 60 |
| `FugibleCustody` | 6 | 6 | 6 |
| `HarvestCoffeApprov` | 2 | 2 | 2 |
| `HistoricalExchange` | 1 | 1 | 1 |
| `IOPV` | 72 | 72 | 72 |
| `IbovespaStockBiggestHighs` | 10 | 10 | 10 |
| `IbovespaStockBiggestLow` | 10 | 10 | 10 |
| `InCash` | 5 | 5 | 5 |
| `InCashMarketBiggestHighs` | 10 | 10 | 10 |
| `InCashMarketBiggestLow` | 10 | 10 | 10 |
| `InstrumentsDerivatives` | 9.317 | 9.317 | 9.317 |
| `InstrumentsEquities` | 72.420 | 72.420 | 72.420 |
| `MarginScenarios` | 136.062 | 7.066 | 7.066 |
| `NegotiStrategi` | 233 | 23 | 23 |
| `OTCInventoryCCP` | 3 | 3 | 3 |
| `OTCInventoryWCCP` | 4 | 4 | 4 |
| `OTCRegistrationCCP` | 3 | 3 | 3 |
| `OTCRegistrationWCCP` | 4 | 4 | 4 |
| `OpenPositionsEquities` | 38.375 | 38.375 | 38.375 |
| `OptionsPurshase` | 5 | 5 | 5 |
| `OptionsSelling` | 5 | 5 | 5 |
| `ProventionCreditVariable` | 10 | 10 | 10 |
| `Register` | 18 | 18 | 18 |
| `Renewals` | 23.386 | 438 | 438 |
| `Repodebenture` | 3.505 | 1.180 | 1.180 |
| `SaleOff` | 12 | 12 | 12 |
| `SharesInvesVolum` | 5 | 5 | 5 |
| `SharesInvesVolumMonthly` | 5 | 5 | 5 |
| `Stock` | 43 | 43 | 43 |
| `StocksOperationSummary` | 58 | 58 | 58 |
| `SwapFlex` | 1 | 1 | 1 |
| `Trade` | 26.322 | 2.152 | 2.152 |
| `ValidLotsSettle` | 1 | 1 | 1 |

### O pregão realmente aconteceu?

A conferência acima compara o arquivo com a lista de tickers que o próprio arquivo traz. Um retrato tirado **antes** do pregão é internamente coerente e passa como íntegro — fecha 100% e não prova nada. Em 18/11/2026 a tabela de negócios de derivativos de 17/11 estava assim: 100% dos tickers declarados e **zero** contratos futuros, porque tinha sido baixada às 06h26 do próprio dia 17. Daí esta segunda pergunta, que usa o mesmo teste do vigia do boletim: as linhas que só existem depois do pregão estão lá?

| tabela | linhas no dia | referência | linhas | piso (70%) | |
|---|---:|---|---:|---:|---|
| `OpenPositionsEquities` | 38.375 | 03/12/2026 | 39.309 | 27.516 | ok |
| `ConsolidatedTradesDerivatives` | 769 | 03/12/2026 | 769 | 538 | ok |

### Alguma tabela veio magra demais?

As duas conferências acima têm pontos cegos: a primeira compara o arquivo com o alvo que ele mesmo traz, a segunda olha só as duas tabelas que decidem quando arquivar. Em 18/11/2026 a `EconomicIndicators` de 17/11 entrou com **4 linhas contra 458** do normal, passou pelas duas, e a página do agro saiu sem boi, milho, etanol e café.

Esta terceira pergunta não precisa saber nada sobre cada tabela: compara o volume do dia com a **mediana dos últimos dez dias dela mesma**, e acusa quem ficou abaixo de metade. Vale para todas, inclusive as que ainda não deram problema.

Nenhuma tabela do pregão conferido ficou abaixo da metade do seu próprio normal.

## 2 · Páginas publicadas

Duas medidas diferentes, que antes eram confundidas numa só. O **mtime** diz quando o gerador escreveu o arquivo e pega gerador que parou de rodar. A **data declarada** diz a que pregão o conteúdo se refere e pega gerador que roda mas cujo dado não anda — que foi o defeito do agro em 16/11.

Pregão mais recente declarado por alguma página: **07/12/2026**.

| página | escrita em | dias parada |
|---|---|---:|
| `autopsias/index.md` | 19/11 14:39 | 18.0 |
| `espectro/grandes-tombos.md` | 22/11 17:30 | 14.9 |
| `espectro/diario-x-intraday.md` | 04/12 18:45 | 2.8 |
| `espectro/zeta-no-teto.md` | 04/12 18:45 | 2.8 |
| `sinais-topo-fundo/index.md` | 04/12 19:01 | 2.8 |
| `sinais-topo-fundo/todos-os-sinais.md` | 04/12 19:01 | 2.8 |
| `sinais-topo-fundo/tutorial.md` | 04/12 19:01 | 2.8 |
| `amplitude/index.md` | 04/12 19:04 | 2.8 |
| `amplitude/avanco-declinio.md` | 04/12 19:04 | 2.8 |
| `larry-williams/index.md` | 04/12 19:04 | 2.8 |
| `tecnico/index.md` | 04/12 19:07 | 2.8 |
| `diario/index.md` | 04/12 19:07 | 2.8 |
| `espectro/index.md` | 04/12 21:10 | 2.7 |
| `posicionamento/derivativos.md` | 05/12 02:16 | 2.5 |
| `posicionamento/aluguel.md` | 05/12 02:16 | 2.5 |
| `adr/index.md` | 05/12 02:16 | 2.5 |
| `juros/index.md` | 05/12 02:16 | 2.5 |
| `posicionamento/index.md` | 05/12 02:16 | 2.5 |
| `ofertas.md` | 05/12 07:15 | 2.3 |
| `por-onde-comecar.md` | 05/12 10:51 | 2.1 |
| `agro/cafe.md` | 05/12 14:05 | 2.0 |
| `agro/soja.md` | 05/12 14:05 | 2.0 |
| `agro/farelo-de-soja.md` | 05/12 14:05 | 2.0 |
| `agro/oleo-de-soja.md` | 05/12 14:05 | 2.0 |
| `agro/milho.md` | 05/12 14:05 | 2.0 |
| `agro/trigo.md` | 05/12 14:05 | 2.0 |
| `agro/arroz.md` | 05/12 14:05 | 2.0 |
| `agro/acucar.md` | 05/12 14:05 | 2.0 |
| `agro/algodao.md` | 05/12 14:05 | 2.0 |
| `agro/boi.md` | 05/12 14:05 | 2.0 |
| `agro/suco-de-laranja.md` | 05/12 14:05 | 2.0 |
| `agro/cacau.md` | 05/12 14:05 | 2.0 |
| `agro/index.md` | 05/12 14:05 | 2.0 |

### Página sem data de dado declarada

**3** páginas na fila: declaram `date:`, que é quando a página foi gerada, mas não `pregao:`, que é a data do dado.

Quem não declara `pregao:` fica fora da conta do pregão mais recente declarado: o `date:` é o relógio da máquina na maioria dos geradores, e nenhum leitor distingue relógio de dado olhando o mesmo campo. Esta lista é a fila de migração, publicada em vez de ficar na cabeça de alguém.

- `espectro/diario-x-intraday.md`
- `espectro/zeta-no-teto.md`
- `lppl.md`

Outras **25** estão **dispensadas** de declarar `pregao:` por não se referirem a pregão nenhum — texto de método, e dado de fonte que não é a B3. O motivo de cada uma está no `SEM_PREGAO` do `integridade.py`, escrito à mão de propósito: adivinhar isso por heurística já tirou desta conferência duas páginas que eram geradas todo dia.

### As páginas concordam entre si?

Cada página do safecluster é conferida contra as operações do motor. Isso não basta: em 17/11/2026 a página de operações mostrava o pregão do dia e o extrato da carteira parava no dia anterior — **as duas corretas em relação à própria fonte, e contraditórias entre si**. A auditoria passou com "68 certas, 0 erradas" porque ninguém comparava as duas versões do mesmo fato. Desde 18/11/2026 ela também compara.

*Última auditoria: 2026-12-06 às 11:07:20 · 70 conferências, 0 divergência(s).*

Nenhuma divergência entre páginas nesta rodada.

## 3 · O que **não** está conferido

A seção mais importante da página. Sem ela, "nenhum problema encontrado" se confunde com "nada foi olhado".

**Tabelas fora da conferência** (6), com o motivo de cada uma. Nenhuma delas é falha de coleta: parte são agrupadores do catálogo, que não têm dados próprios, e parte são séries ou valores únicos, que não têm ticker a conferir. O motivo vai escrito porque "sem alvo" sozinho insinuaria falta da B3 e esconderia que três delas nem são tabelas de dados.

| tabela | linhas | por quê |
|---|---:|---|
| `AverageChart` | 13 | não achei a coluna do ticker |
| `DIover` | 1 | não achei a coluna do ticker |
| `INDEXES` | 0 | agrupador do catálogo (34 item(ns)), não tem dados próprios |
| `IndicesB3` | 33 | sem lista de tickers — é série ou valor único, não tem ticker a conferir |
| `Previa` | 0 | agrupador do catálogo (3 item(ns)), não tem dados próprios |
| `PreviaQuadrimestral` | 0 | agrupador do catálogo (34 item(ns)), não tem dados próprios |

**Páginas sem `date:` no cabeçalho** (6). O mtime mostra que o gerador rodou, mas sem data declarada não dá para saber se o *dado* avançou junto.

- `autopsias/index.md`
- `avisos/index.md`
- `horarios/index.md`
- `por-onde-comecar.md`
- `posicionamento/index.md`
- `sinais-topo-fundo/tutorial.md`

**Perdas definitivas** (31). Dias que entraram incompletos no acervo e saíram do ar da B3 antes de poderem ser refeitos: ela mantém só os ~21 pregões mais recentes. O acervo guarda a única cópia que existe desses dias, e ela está incompleta. Não há conserto — está escrito aqui para que quem usar esses pregões num estudo saiba que eles são diferentes dos outros.

| tabela | pregão | obtido | declarado | completude | registrado em |
|---|---|---:|---:|---:|---|
| `ConsolidatedTradesEquities` | 15/10/2026 | 57.320 | 81.364 | **70,4%** | 2026-11-17 |
| `InstrumentsEquities` | 15/10/2026 | 87.376 | 87.556 | **99,8%** | 2026-12-07 |
| `InstrumentsEquities` | 16/10/2026 | 95.287 | 95.436 | **99,8%** | 2026-12-07 |
| `InstrumentsEquities` | 21/10/2026 | 77.297 | 77.458 | **99,8%** | 2026-12-07 |
| `InstrumentsEquities` | 22/10/2026 | 77.455 | 77.555 | **99,9%** | 2026-12-07 |
| `InstrumentsEquities` | 29/10/2026 | 79.431 | 79.592 | **99,8%** | 2026-12-07 |
| `InstrumentsEquities` | 04/11/2026 | 79.798 | 79.966 | **99,8%** | 2026-12-07 |
| `NegotiStrategi` | 22/10/2026 | 265 | 469 | **56,5%** | 2026-12-07 |
| `Renewals` | 15/10/2026 | 22.250 | 31.888 | **69,8%** | 2026-12-07 |
| `Renewals` | 16/10/2026 | 24.078 | 37.117 | **64,9%** | 2026-12-07 |
| `Renewals` | 21/10/2026 | 93.178 | 143.949 | **64,7%** | 2026-12-07 |
| `Renewals` | 22/10/2026 | 12.365 | 18.209 | **67,9%** | 2026-12-07 |
| `Renewals` | 23/10/2026 | 19.364 | 26.214 | **73,9%** | 2026-12-07 |
| `Renewals` | 27/10/2026 | 42.244 | 57.968 | **72,9%** | 2026-12-07 |
| `Renewals` | 28/10/2026 | 101.451 | 151.640 | **66,9%** | 2026-12-07 |
| `Renewals` | 29/10/2026 | 17.480 | 23.312 | **75,0%** | 2026-12-07 |
| `Renewals` | 30/10/2026 | 5.942 | 6.415 | **92,6%** | 2026-12-07 |
| `Renewals` | 04/11/2026 | 83.387 | 126.983 | **65,7%** | 2026-12-07 |
| `Renewals` | 05/11/2026 | 31.021 | 47.056 | **65,9%** | 2026-12-07 |
| `Trade` | 13/10/2026 | 25.000 | 30.603 | **81,7%** | 2026-12-07 |
| `Trade` | 14/10/2026 | 19.686 | 28.186 | **69,8%** | 2026-12-07 |
| `Trade` | 15/10/2026 | 27.260 | 36.572 | **74,5%** | 2026-12-07 |
| `Trade` | 16/10/2026 | 24.348 | 33.445 | **72,8%** | 2026-12-07 |
| `Trade` | 19/10/2026 | 24.481 | 27.862 | **87,9%** | 2026-12-07 |
| `Trade` | 20/10/2026 | 25.718 | 32.383 | **79,4%** | 2026-12-07 |
| `Trade` | 21/10/2026 | 22.576 | 29.977 | **75,3%** | 2026-12-07 |
| `Trade` | 23/10/2026 | 27.960 | 38.616 | **72,4%** | 2026-12-07 |
| `Trade` | 27/10/2026 | 27.259 | 27.995 | **97,4%** | 2026-12-07 |
| `Trade` | 28/10/2026 | 26.427 | 28.705 | **92,1%** | 2026-12-07 |
| `Trade` | 29/10/2026 | 32.862 | 41.651 | **78,9%** | 2026-12-07 |
| `Trade` | 30/10/2026 | 28.013 | 40.757 | **68,7%** | 2026-12-07 |

**Páginas estáticas**, fora de qualquer conferência de atualização:

- `calendario.md` — widget do myfxbook, a tabela se atualiza no navegador

## 4 · Acervo de negócios tick a tick

Barras de 1 minuto dos contratos de índice, montadas dos negócios individuais que a B3 publica por pregão. É fonte primária: não depende de feed e não some quando o MetaTrader para.

| o que | situação |
|---|---|
| Pregões arquivados | **32**, de 19/10/2026 a 04/12/2026 |
| Tamanho | 673 KB |
| Pregões parciais | **4** |
| Dias úteis sem arquivo na faixa | **1** |

A B3 mantém esses arquivos por cerca de 21 pregões. O acervo só cresce para frente: o que não for guardado a tempo some, e por isso ele começa em 19/10/2026 e não antes.

**Pregões parciais.** O arquivo da B3 veio sem parte do dia. Os dados ficam guardados assim mesmo — meio pregão ainda serve, desde que quem for usar saiba o que está pegando.

| pregão | instrumento | primeira barra | última barra |
|---|---|---|---|
| 27/10/2026 | `WINZ26` | 12:36 | 18:31 |
| 29/10/2026 | `WINZ26` | 12:04 | 18:31 |
| 05/11/2026 | `WINZ26` | 10:24 | 18:31 |
| 25/11/2026 | `WINZ26` | 09:47 | 18:31 |

**Dia útil sem arquivo:** 28/10/2026. Houve pregão nesse dia — ele está no boletim diário —, mas o arquivo de negócios não existe no site da B3. Não é falha de coleta.

## 5 · Boletim contra o arquivo consolidado da B3

### 0 divergências de alarme em 13.072 papéis

Pregão de 04/12/2026, conferido em 06/12/2026 às 14h45. A B3 publica os negócios consolidados por dois caminhos: o Boletim Diário, que este site arquiva, e o arquivo regulatório `TradeInformationConsolidatedFile` (Status do Arquivo: Final, 70.780 papéis). Aqui os dois são comparados papel a papel.

| o que foi comparado | papéis com diferença | leitura |
|---|---|---|
| papel do arquivo da B3 que falta no boletim | 0 | **alarme** |
| mínimo, máximo ou último preço (ações e opções) | 0 | **alarme** |
| quantidade negociada (ações e opções) | 311 | informativo |
| número de negócios (ações e opções) | 311 | informativo |
| preço médio (ações e opções) | 21 | informativo |
| volume financeiro (ações e opções) | 0 | informativo |
| volume financeiro (derivativos, em 5.233 papéis) | 47 | informativo |
| preço (derivativos) | 6 | informativo |

Derivativos com preço diferente: `BITZ26`, `DITF37`, `ETRZ26`, `GLDG27`, `GLDZ26`, `SOLZ26`.

**Por que só o preço é alarme.** Medido em quatro pregões (01 a 04/12/2026): o mínimo, o máximo e o último preço das ações e opções nunca divergiram entre as duas fontes, em cerca de 13 mil papéis por dia. Já a quantidade, o número de negócios, o preço médio e o volume divergem em alguns papéis mesmo com as duas fontes fechadas — num dia o boletim somou o after market na quantidade de 311 papéis, noutro contou um negócio a mais em 20 BDRs, em dois dias não houve diferença. Nos derivativos, o volume dos contratos de taxa difere por um fator que muda a cada dia, e os futuros de bitcoin, éter, solana e ouro têm no boletim outro último preço e mais negócios. A causa dessas diferenças não foi medida; por isso elas ficam à vista, contadas, sem virar alarme.

## 6 · Régua de linhas em todo o acervo

### 70 arquivos em alarme

Medido em 07/12/2026 às 14h17: **2.307 arquivos** de 68 tabelas, do pregão de 12/10/2026 ao de 04/12/2026. As conferências de cima olham só o pregão mais recente; esta olha todos os que estão guardados.

A régua procura três coisas em cada arquivo: **linha repetida**, **papel declarado pela B3 que não veio** e **arquivo encolhido** (menos da metade do menor dos dez dias anteriores da mesma tabela). Linha repetida é o sinal de um defeito da API da B3 na captura da madrugada: uma linha entra duas vezes na borda de uma página e outra some no lugar dela, de modo que o arquivo fica com o número certo de linhas e o conteúdo errado. Em 06 e 07/12/2026 a régua, passada à mão, achou 34 arquivos assim em 8 tabelas, e nenhum deles tinha alarme.

| tabela | pregão | linhas | defeito | pregões desde então |
|---|---|---:|---|---:|
| `ConsolidatedTradesRVAfter` | 03/11/2026 | 33 | encolhido: o normal é perto de 776 | 23 |
| `ConsolidatedTradesRVAfter` | 04/11/2026 | 30 | encolhido: o normal é perto de 776 | 22 |
| `ConsolidatedTradesRVAfter` | 05/11/2026 | 28 | encolhido: o normal é perto de 776 | 21 |
| `ConsolidatedTradesRVAfter` | 09/11/2026 | 26 | encolhido: o normal é perto de 774 | 19 |
| `ConsolidatedTradesRVAfter` | 10/11/2026 | 39 | encolhido: o normal é perto de 774 | 18 |
| `ConsolidatedTradesRVAfter` | 11/11/2026 | 25 | encolhido: o normal é perto de 774 | 17 |
| `ConsolidatedTradesRVAfter` | 12/11/2026 | 25 | encolhido: o normal é perto de 774 | 16 |
| `ConsolidatedTradesRVAfter` | 16/11/2026 | 29 | encolhido: o normal é perto de 762 | 14 |
| `ConsolidatedTradesRVAfter` | 17/11/2026 | 27 | encolhido: o normal é perto de 762 | 13 |
| `ConsolidatedTradesRVAfter` | 18/11/2026 | 30 | encolhido: o normal é perto de 762 | 12 |
| `ConsolidatedTradesRVAfter` | 23/11/2026 | 25 | encolhido: o normal é perto de 696 | 9 |
| `ConsolidatedTradesRVAfter` | 24/11/2026 | 27 | encolhido: o normal é perto de 696 | 8 |
| `ConsolidatedTradesRVAfter` | 25/11/2026 | 22 | encolhido: o normal é perto de 696 | 7 |
| `ConsolidatedTradesRVAfter` | 26/11/2026 | 31 | encolhido: o normal é perto de 696 | 6 |
| `ConsolidatedTradesRVAfter` | 30/11/2026 | 27 | encolhido: o normal é perto de 610 | 4 |
| `ConsolidatedTradesRVAfter` | 01/12/2026 | 31 | encolhido: o normal é perto de 610 | 3 |
| `ConsolidatedTradesRVAfter` | 02/12/2026 | 25 | encolhido: o normal é perto de 610 | 2 |
| `DeadlineDepositSecurities` | 25/11/2026 | 2 | encolhido: o normal é perto de 32 | 7 |
| `ForwardMarket` | 13/11/2026 | 47 | encolhido: o normal é perto de 163 | 15 |
| `HistoricalExchange` | 17/11/2026 | 1 | encolhido: o normal é perto de 3 | 13 |
| `HistoricalExchange` | 18/11/2026 | 1 | encolhido: o normal é perto de 3 | 12 |
| `HistoricalExchange` | 19/11/2026 | 1 | encolhido: o normal é perto de 3 | 11 |
| `HistoricalExchange` | 23/11/2026 | 1 | encolhido: o normal é perto de 3 | 9 |
| `HistoricalExchange` | 24/11/2026 | 1 | encolhido: o normal é perto de 3 | 8 |
| `HistoricalExchange` | 25/11/2026 | 1 | encolhido: o normal é perto de 3 | 7 |
| `HistoricalExchange` | 26/11/2026 | 1 | encolhido: o normal é perto de 3 | 6 |
| `HistoricalExchange` | 27/11/2026 | 1 | encolhido: o normal é perto de 3 | 5 |
| `HistoricalExchange` | 30/11/2026 | 1 | encolhido: o normal é perto de 3 | 4 |
| `HistoricalExchange` | 01/12/2026 | 1 | encolhido: o normal é perto de 3 | 3 |
| `HistoricalExchange` | 02/12/2026 | 1 | encolhido: o normal é perto de 3 | 2 |
| `IbovespaStockBiggestLow` | 26/11/2026 | 1 | encolhido: o normal é perto de 10 | 6 |
| `MarginScenarios` | 04/11/2026 | 3.371 | encolhido: o normal é perto de 132.067 | 22 |
| `ProventionCreditVariable` | 03/11/2026 | 7 | encolhido: o normal é perto de 24 | 23 |
| `ProventionCreditVariable` | 02/12/2026 | 1 | encolhido: o normal é perto de 24 | 2 |
| `SaleOff` | 17/11/2026 | 12 | encolhido: o normal é perto de 47 | 13 |
| `SaleOff` | 18/11/2026 | 12 | encolhido: o normal é perto de 47 | 12 |
| `SaleOff` | 19/11/2026 | 12 | encolhido: o normal é perto de 47 | 11 |
| `SaleOff` | 23/11/2026 | 12 | encolhido: o normal é perto de 47 | 9 |
| `SaleOff` | 24/11/2026 | 12 | encolhido: o normal é perto de 47 | 8 |
| `SaleOff` | 25/11/2026 | 12 | encolhido: o normal é perto de 47 | 7 |
| `SaleOff` | 26/11/2026 | 12 | encolhido: o normal é perto de 47 | 6 |
| `SaleOff` | 27/11/2026 | 12 | encolhido: o normal é perto de 47 | 5 |
| `SaleOff` | 30/11/2026 | 12 | encolhido: o normal é perto de 47 | 4 |
| `SaleOff` | 01/12/2026 | 12 | encolhido: o normal é perto de 47 | 3 |
| `SaleOff` | 02/12/2026 | 12 | encolhido: o normal é perto de 47 | 2 |
| `SwapFlex` | 13/11/2026 | 1 | encolhido: o normal é perto de 10 | 15 |
| `SwapFlex` | 17/11/2026 | 1 | encolhido: o normal é perto de 9 | 13 |
| `SwapFlex` | 18/11/2026 | 1 | encolhido: o normal é perto de 9 | 12 |
| `SwapFlex` | 19/11/2026 | 1 | encolhido: o normal é perto de 9 | 11 |
| `SwapFlex` | 24/11/2026 | 1 | encolhido: o normal é perto de 9 | 8 |
| `SwapFlex` | 25/11/2026 | 1 | encolhido: o normal é perto de 9 | 7 |
| `SwapFlex` | 26/11/2026 | 1 | encolhido: o normal é perto de 9 | 6 |
| `SwapFlex` | 27/11/2026 | 2 | encolhido: o normal é perto de 9 | 5 |
| `SwapFlex` | 30/11/2026 | 2 | encolhido: o normal é perto de 9 | 4 |
| `SwapFlex` | 01/12/2026 | 1 | encolhido: o normal é perto de 9 | 3 |
| `SwapFlex` | 02/12/2026 | 2 | encolhido: o normal é perto de 9 | 2 |
| `SwapFlex` | 03/12/2026 | 1 | encolhido: o normal é perto de 9 | 1 |
| `ValidLotsSettle` | 13/11/2026 | 1 | encolhido: o normal é perto de 8 | 15 |
| `ValidLotsSettle` | 17/11/2026 | 1 | encolhido: o normal é perto de 8 | 13 |
| `ValidLotsSettle` | 18/11/2026 | 1 | encolhido: o normal é perto de 8 | 12 |
| `ValidLotsSettle` | 19/11/2026 | 1 | encolhido: o normal é perto de 8 | 11 |
| `ValidLotsSettle` | 23/11/2026 | 1 | encolhido: o normal é perto de 8 | 9 |
| `ValidLotsSettle` | 24/11/2026 | 1 | encolhido: o normal é perto de 8 | 8 |
| `ValidLotsSettle` | 25/11/2026 | 1 | encolhido: o normal é perto de 8 | 7 |
| `ValidLotsSettle` | 26/11/2026 | 1 | encolhido: o normal é perto de 8 | 6 |
| `ValidLotsSettle` | 27/11/2026 | 1 | encolhido: o normal é perto de 8 | 5 |
| `ValidLotsSettle` | 30/11/2026 | 1 | encolhido: o normal é perto de 8 | 4 |
| `ValidLotsSettle` | 01/12/2026 | 1 | encolhido: o normal é perto de 8 | 3 |
| `ValidLotsSettle` | 02/12/2026 | 1 | encolhido: o normal é perto de 8 | 2 |
| `ValidLotsSettle` | 03/12/2026 | 1 | encolhido: o normal é perto de 8 | 1 |

A B3 mantém no ar cerca de 21 pregões, e o prazo não é igual para todas as tabelas: já foi medida tabela que some com 20 e tabela que ainda vem com 22. Quem tenta refazer e recebe vazio registra a perda; passados 25 pregões, a régua registra sozinha.

**Sem conserto** (31): `ConsolidatedTradesEquities` em 1 pregão, `InstrumentsEquities` em 6 pregões, `NegotiStrategi` em 1 pregão, `Renewals` em 11 pregões, `Trade` em 12 pregões. Passaram do prazo da B3 sem serem refeitos; a lista, dia a dia, está nas perdas definitivas da seção 3.

**Menores que o normal, e é dado da B3** (8): `AnalyticalFramework2` de 03/12/2026 (1 linhas, conferido em 07/12/2026), `ConsolidatedTradesRVAfter` de 03/12/2026 (27 linhas, conferido em 07/12/2026), `HistoricalExchange` de 03/12/2026 (1 linhas, conferido em 07/12/2026), `HistoricalExchange` de 04/12/2026 (1 linhas, conferido em 07/12/2026), `SaleOff` de 03/12/2026 (12 linhas, conferido em 07/12/2026), `SaleOff` de 04/12/2026 (12 linhas, conferido em 07/12/2026), `SwapFlex` de 04/12/2026 (1 linhas, conferido em 07/12/2026), `ValidLotsSettle` de 04/12/2026 (1 linhas, conferido em 07/12/2026). Foram baixados de novo e a B3 entrega o mesmo conteúdo; o arquivo guardado é fiel à fonte.

**Menores que o normal, sem como conferir** (3): `FlexibleOptions` de 26/10/2026 (215 linhas contra cerca de 1.220), `ProventionCreditVariable` de 28/10/2026 (7 linhas contra cerca de 25), `Renewals` de 26/10/2026 (507 linhas contra cerca de 26.214). A B3 já não entrega esses dias; não dá para saber se foi dia fraco ou arquivo cortado.

**Conserto automático.** Última rodada em 07/12/2026 às 14h17: 8 arquivo(s) em alarme no começo; 8 conferido(s) como dado da B3; 70 em alarme no fim; 0 min.

**Fora da conta** (9 arquivos): `ConsolidatedRecords`, `InstrumentRegistration`. São tabelas que o site deixou de coletar por decisão própria; o que já estava guardado ficou como estava.

## O que a auditoria viu mudar

As conferências acima são recontadas a cada rodada; **esta seção é a única parte da página que vem de registro guardado**. Ela responde o que a contagem de hoje não responde: *desde quando* está assim — se o problema nasceu agora ou está aí há duas semanas sem ninguém ver.

Estes eventos ficam aqui e não na Linha do Tempo, que é o journal de mercado.

| conferência | situação agora | desde |
|---|---|---|
| Boletim contra o arquivo consolidado da B3 | sem divergência | 06/12/2026 14:47 |
| Conteúdo fora da curva | sem divergência | 05/12/2026 02:16 |
| Páginas declarando pregão que não existiu | sem divergência | 02/12/2026 10:35 |
| Páginas sem data no cabeçalho | sem divergência | 02/12/2026 19:06 |
| Régua de linhas em todo o acervo | sem divergência | 07/12/2026 14:00 |
| Sinal de que o pregão aconteceu | sem divergência | 02/12/2026 10:23 |
| Tabelas incompletas | sem divergência | 06/12/2026 15:26 |
| Tabelas sem alvo publicado pela B3 | divergência em: AverageChart, DIover, INDEXES, IndicesB3, Previa, PreviaQuadrimestral | 06/12/2026 14:47 |

**22 mudança(s) registrada(s)**, a mais antiga de 02/12/2026 10:23. [**Ver o que mudou e quando**](eventos) — a lista inteira, do mais recente para o mais antigo, com planilha para baixar.

## Como isto é medido

O `integridade.py` roda junto com as páginas do boletim, abre cada arquivo do acervo do pregão mais recente, conta as linhas distintas e compara com o `availableTickers` que veio no próprio arquivo da B3. Depois percorre todas as páginas publicadas lendo a hora de gravação e o `date:` do cabeçalho. Nenhum número desta página é guardado de uma rodada para a outra: tudo é recontado na hora, e o que não puder ser contado aparece na seção 3 em vez de sumir.

