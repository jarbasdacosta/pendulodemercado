---
title: "🔎 Integridade dos dados"
date: 2026-12-02
pregao: 2026-12-01
description: "O que foi conferido, contra qual fonte e quando — medido na hora, tabela por tabela e página por página"
tags: [integridade]
---

*Pregão conferido: **01/12/2026**, com 61 tabelas no acervo · página gerada em 02/12/2026 14:30*

O pregão conferido é o último **fechado e arquivado inteiro**, não o de hoje: enquanto o dia corre, só algumas tabelas estão gravadas, e conferir um dia pela metade produziria alarme falso.

Esta página não declara que o site está correto. Ela **mede** e escreve o resultado, inclusive quando o resultado é ruim. Cada número abaixo vem de uma contagem feita agora, contra a fonte que a própria B3 publica.

## Resumo

| o que | situação |
|---|---|
| Tabelas do boletim conferidas | **55** de 61 guardadas |
| Tabelas incompletas | **nenhuma** |
| Tabelas sem alvo publicado pela B3 | 6 — não há como conferir |
| Pregão com sinal de que aconteceu | sim |
| Tabelas com conteúdo fora da curva | **1** — veja a seção 1 |
| Páginas publicadas | 380 |
| Conferências cruzadas das páginas | 72 certas, nenhuma divergência |
| Página escrita mais recentemente | 02/12 14:30 |
| Páginas sem data no cabeçalho | 7 — cegas para a conferência de dado |

## 1 · Acervo do boletim diário

A B3 publica, no próprio boletim, a lista de tickers de cada tabela. Essa lista é o alvo: baixou certo quando todo ticker declarado aparece no que chegou. É a mesma ideia usada nos feriados, onde o alvo é o `WdrwlDays` que ela publica por contrato.

A conferência é por **conjunto**, não por contagem de linhas: várias tabelas trazem muitas linhas para o mesmo ticker. Ticker faltando é fatia da tabela que nunca chegou — foi assim que a tabela de negócios de ações ficou semanas com 22 mil tickers ausentes sem ninguém notar. O que isto **não** prova é que todas as linhas de cada ticker vieram: com o que a B3 publica, cobertura de conjunto é o teto do que dá para afirmar.

### Completas (55)

Bateram exatamente com o alvo da B3. As incompletas estão acima e não se repetem aqui.

| tabela | linhas | tickers obtidos | declarados pela B3 |
|---|---:|---:|---:|
| `AnalyticalFramework2` | 460 | 460 | 460 |
| `BTBLendingOpenPosition` | 2.976 | 1.046 | 1.046 |
| `BTBLoanBalance` | 4.753 | 1.659 | 1.659 |
| `BTBTrade` | 51.216 | 555 | 555 |
| `CNLDistrionCoffeLocation` | 1 | 1 | 1 |
| `CNLHarvestCoffeApprov` | 1 | 1 | 1 |
| `CNLValidLotsSettle` | 1 | 1 | 1 |
| `COEInventory` | 1 | 1 | 1 |
| `COERegistration` | 1 | 1 | 1 |
| `ConsolidatedTradesDerivatives` | 7.638 | 7.638 | 7.638 |
| `ConsolidatedTradesDerivativesAfter` | 53 | 53 | 53 |
| `ConsolidatedTradesEquities` | 64.179 | 64.179 | 64.179 |
| `ConsolidatedTradesRVAfter` | 31 | 31 | 31 |
| `Custody` | 57 | 57 | 57 |
| `DailyAverageDerivatives2` | 9 | 9 | 9 |
| `DailyAverageStocks` | 9 | 9 | 9 |
| `DeadlineDepositSecurities` | 338 | 284 | 284 |
| `DebenturesBusiness` | 80 | 80 | 80 |
| `DerivativesMtM` | 4 | 4 | 4 |
| `DerivativesOperation2` | 94 | 94 | 94 |
| `DistrionCoffeLocation` | 17 | 17 | 17 |
| `EconomicIndicators` | 442 | 64 | 64 |
| `EletronicTerm` | 1 | 1 | 1 |
| `FlexibleOptions` | 927 | 113 | 113 |
| `Forward` | 5 | 5 | 5 |
| `ForwardMarket` | 75 | 75 | 75 |
| `FugibleCustody` | 6 | 6 | 6 |
| `HarvestCoffeApprov` | 2 | 2 | 2 |
| `HistoricalExchange` | 1 | 1 | 1 |
| `IOPV` | 72 | 72 | 72 |
| `IbovespaStockBiggestHighs` | 10 | 10 | 10 |
| `IbovespaStockBiggestLow` | 10 | 10 | 10 |
| `InCash` | 6 | 6 | 6 |
| `InCashMarketBiggestHighs` | 11 | 11 | 11 |
| `InCashMarketBiggestLow` | 10 | 10 | 10 |
| `InstrumentsDerivatives` | 9.701 | 9.701 | 9.701 |
| `MarginScenarios` | 116.815 | 6.332 | 6.332 |
| `NegotiStrategi` | 205 | 23 | 23 |
| `OTCInventoryCCP` | 3 | 3 | 3 |
| `OTCInventoryWCCP` | 4 | 4 | 4 |
| `OTCRegistrationCCP` | 3 | 3 | 3 |
| `OTCRegistrationWCCP` | 4 | 4 | 4 |
| `OpenPositionsEquities` | 38.434 | 38.434 | 38.434 |
| `OptionsPurshase` | 5 | 5 | 5 |
| `OptionsSelling` | 5 | 5 | 5 |
| `ProventionCreditVariable` | 14 | 14 | 14 |
| `Register` | 21 | 21 | 21 |
| `Renewals` | 2.318 | 46 | 46 |
| `SaleOff` | 12 | 12 | 12 |
| `SharesInvesVolum` | 5 | 5 | 5 |
| `SharesInvesVolumMonthly` | 5 | 5 | 5 |
| `Stock` | 43 | 43 | 43 |
| `StocksOperationSummary` | 56 | 56 | 56 |
| `SwapFlex` | 1 | 1 | 1 |
| `ValidLotsSettle` | 1 | 1 | 1 |

### O pregão realmente aconteceu?

A conferência acima compara o arquivo com a lista de tickers que o próprio arquivo traz. Um retrato tirado **antes** do pregão é internamente coerente e passa como íntegro — fecha 100% e não prova nada. Em 18/11/2026 a tabela de negócios de derivativos de 17/11 estava assim: 100% dos tickers declarados e **zero** contratos futuros, porque tinha sido baixada às 06h26 do próprio dia 17. Daí esta segunda pergunta, que usa o mesmo teste do vigia do boletim: as linhas que só existem depois do pregão estão lá?

| tabela | linhas no dia | referência | linhas | piso (70%) | |
|---|---:|---|---:|---:|---|
| `OpenPositionsEquities` | 38.434 | 30/11/2026 | 37.902 | 26.531 | ok |
| `ConsolidatedTradesDerivatives` | 769 | 30/11/2026 | 764 | 534 | ok |

### Alguma tabela veio magra demais?

As duas conferências acima têm pontos cegos: a primeira compara o arquivo com o alvo que ele mesmo traz, a segunda olha só as duas tabelas que decidem quando arquivar. Em 18/11/2026 a `EconomicIndicators` de 17/11 entrou com **4 linhas contra 458** do normal, passou pelas duas, e a página do agro saiu sem boi, milho, etanol e café.

Esta terceira pergunta não precisa saber nada sobre cada tabela: compara o volume do dia com a **mediana dos últimos dez dias dela mesma**, e acusa quem ficou abaixo de metade. Vale para todas, inclusive as que ainda não deram problema.

| tabela | linhas no dia | linhas no pregão anterior | do normal |
|---|---:|---:|---:|
| `Renewals` | 2.318 | 2.228 | 9% |

## 2 · Páginas publicadas

Duas medidas diferentes, que antes eram confundidas numa só. O **mtime** diz quando o gerador escreveu o arquivo e pega gerador que parou de rodar. A **data declarada** diz a que pregão o conteúdo se refere e pega gerador que roda mas cujo dado não anda — que foi o defeito do agro em 16/11.

Pregão mais recente declarado por alguma página: **02/12/2026**.

| página | escrita em | dias parada |
|---|---|---:|
| `por-onde-comecar.md` | 16/11 15:20 | 16.0 |
| `autopsias/index.md` | 19/11 14:39 | 13.0 |
| `espectro/grandes-tombos.md` | 22/11 17:30 | 9.9 |
| `espectro/index.md` | 27/11 21:22 | 4.7 |
| `ofertas.md` | 28/11 07:15 | 4.3 |

### Página sem data de dado declarada

**3** páginas na fila: declaram `date:`, que é quando a página foi gerada, mas não `pregao:`, que é a data do dado.

Quem não declara `pregao:` fica fora da conta do pregão mais recente declarado: o `date:` é o relógio da máquina na maioria dos geradores, e nenhum leitor distingue relógio de dado olhando o mesmo campo. Esta lista é a fila de migração, publicada em vez de ficar na cabeça de alguém.

- `espectro/diario-x-intraday.md`
- `espectro/zeta-no-teto.md`
- `lppl.md`

Outras **13** estão **dispensadas** de declarar `pregao:` por não se referirem a pregão nenhum — texto de método, e dado de fonte que não é a B3. O motivo de cada uma está no `SEM_PREGAO` do `integridade.py`, escrito à mão de propósito: adivinhar isso por heurística já tirou desta conferência duas páginas que eram geradas todo dia.

### As páginas concordam entre si?

Cada página do safecluster é conferida contra as operações do motor. Isso não basta: em 17/11/2026 a página de operações mostrava o pregão do dia e o extrato da carteira parava no dia anterior — **as duas corretas em relação à própria fonte, e contraditórias entre si**. A auditoria passou com "68 certas, 0 erradas" porque ninguém comparava as duas versões do mesmo fato. Desde 18/11/2026 ela também compara.

*Última auditoria: 2026-12-01 às 20:25:43 · 72 conferências, 0 divergência(s).*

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

**Páginas sem `date:` no cabeçalho** (7). O mtime mostra que o gerador rodou, mas sem data declarada não dá para saber se o *dado* avançou junto.

- `autopsias/index.md`
- `avisos/index.md`
- `diario/index.md`
- `horarios/index.md`
- `por-onde-comecar.md`
- `posicionamento/index.md`
- `sinais-topo-fundo/tutorial.md`

**Perdas definitivas** (1). Dias que entraram incompletos no acervo e saíram do ar da B3 antes de poderem ser refeitos: ela mantém só os ~21 pregões mais recentes. O acervo guarda a única cópia que existe desses dias, e ela está incompleta. Não há conserto — está escrito aqui para que quem usar esses pregões num estudo saiba que eles são diferentes dos outros.

| tabela | pregão | obtido | declarado | completude | registrado em |
|---|---|---:|---:|---:|---|
| `ConsolidatedTradesEquities` | 15/10/2026 | 57.320 | 81.364 | **70,4%** | 2026-11-17 |

**Páginas estáticas**, fora de qualquer conferência de atualização:

- `calendario.md` — widget do myfxbook, a tabela se atualiza no navegador

## 4 · Acervo de negócios tick a tick

Barras de 1 minuto dos contratos de índice, montadas dos negócios individuais que a B3 publica por pregão. É fonte primária: não depende de feed e não some quando o MetaTrader para.

| o que | situação |
|---|---|
| Pregões arquivados | **29**, de 19/10/2026 a 01/12/2026 |
| Tamanho | 606 KB |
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

## O que a auditoria viu mudar

As conferências acima são recontadas a cada rodada; **esta seção é a única parte da página que vem de registro guardado**. Ela responde o que a contagem de hoje não responde: *desde quando* está assim — se o problema nasceu agora ou está aí há duas semanas sem ninguém ver.

Estes eventos ficam aqui e não na Linha do Tempo, que é o journal de mercado.

| conferência | situação agora | desde |
|---|---|---|
| Conteúdo fora da curva | divergência em: Renewals | 02/12/2026 10:23 |
| Páginas declarando pregão que não existiu | sem divergência | 02/12/2026 10:35 |
| Páginas sem data no cabeçalho | divergência em: diario/index.md | 02/12/2026 11:15 |
| Sinal de que o pregão aconteceu | sem divergência | 02/12/2026 10:23 |
| Tabelas incompletas | sem divergência | 02/12/2026 10:23 |
| Tabelas sem alvo publicado pela B3 | divergência em: AverageChart, DIover, INDEXES, IndicesB3, Previa, PreviaQuadrimestral | 02/12/2026 10:23 |

### As mudanças mais recentes

| quando | conferência | o que mudou |
|---|---|---|
| 02/12/2026 11:15 | Páginas sem data no cabeçalho | divergência em: diario/index.md, historico.md, intraday/index.md → divergência em: diario/index.md |
| 02/12/2026 10:52 | Páginas sem data no cabeçalho | divergência em: autopsias/index.md, avisos/index.md, diario/index.md, historico.md, horarios/index.md, intraday/index.md, por-onde-comecar.md, posicionamento/index.md, sinais-topo-fundo/tutorial.md → divergência em: diario/index.md, historico.md, intraday/index.md |
| 02/12/2026 10:35 | Páginas declarando pregão que não existiu | divergência em: espectro/grandes-tombos.md → sem divergência |
| 02/12/2026 10:23 | Conteúdo fora da curva | Passou a ser acompanhado: divergência em: Renewals |
| 02/12/2026 10:23 | Páginas sem data no cabeçalho | Passou a ser acompanhado: divergência em: autopsias/index.md, avisos/index.md, diario/index.md, historico.md, horarios/index.md, intraday/index.md, por-onde-comecar.md, posicionamento/index.md, sinais-topo-fundo/tutorial.md |
| 02/12/2026 10:23 | Páginas declarando pregão que não existiu | Passou a ser acompanhado: divergência em: espectro/grandes-tombos.md |
| 02/12/2026 10:23 | Sinal de que o pregão aconteceu | Passou a ser acompanhado: sem divergência |
| 02/12/2026 10:23 | Tabelas incompletas | Passou a ser acompanhado: sem divergência |
| 02/12/2026 10:23 | Tabelas sem alvo publicado pela B3 | Passou a ser acompanhado: divergência em: AverageChart, DIover, INDEXES, IndicesB3, Previa, PreviaQuadrimestral |

## Como isto é medido

O `integridade.py` roda junto com as páginas do boletim, abre cada arquivo do acervo do pregão mais recente, conta as linhas distintas e compara com o `availableTickers` que veio no próprio arquivo da B3. Depois percorre todas as páginas publicadas lendo a hora de gravação e o `date:` do cabeçalho. Nenhum número desta página é guardado de uma rodada para a outra: tudo é recontado na hora, e o que não puder ser contado aparece na seção 3 em vez de sumir.

