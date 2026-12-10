---
title: "📅 Histórico por ano"
date: 2026-12-10
pregao: 2026-12-10
tags: [operacoes]
description: "Todas as operações de cada regra, ano a ano, desde 2000"
---

> [!info] Como ler os números desta tabela
> 
> Cada célula é **operações · quantas deram lucro (✓) · soma dos resultados**. Em `14 op · 6 ✓ · +12,1%`, foram 14 operações, 6 ganharam e 8 perderam — e o **+12,1% já é o saldo**: as perdedoras entram subtraindo, e o custo de **0,05% por operação** já está descontado.
> 
> A operação conta no ano em que **saiu**, não no que entrou.
> 
> **A coluna Total soma as colunas da linha — e isso não é o retorno de uma carteira.** Somar +54% de uma regra com +38% de outra suporia ter o capital inteiro nas duas ao mesmo tempo. As regras podem estar posicionadas simultaneamente, e nenhuma divisão de capital entre elas está embutida aqui. Use o Total para comparar anos entre si, não como resultado que alguém teria tido.
> 
> Os percentuais são do **índice à vista**, sem juros compostos e sem impostos. Operando WIN, o comprado ainda paga o carrego dos juros.

> [!info]- 📖 O que é cada regra (clique para abrir)
>
> Os nomes que aparecem nas colunas e nas tabelas desta página:
>
> | Nome | O que precisa acontecer para comprar | Onde fica o stop | O que faz sair |
> |---|---|---|---|
> | **📈 Tendência MME9 · Diário** | um candle **fecha acima da MME9** → compra se o preço passar da **máxima** dele em até 3 pregões | **10% abaixo da entrada**, e não se move | um candle fecha abaixo da MME9 → sai se o preço passar da **mínima** dele em até 3 pregões |
> | **📈 Tendência MME9 · Semanal** | a mesma regra em candles semanais: o sinal só conta com a **semana fechada**, mas a ordem pode executar em qualquer dia | **10% abaixo da entrada**, e não se move | uma semana fecha abaixo da MME9 → sai se o preço passar da mínima dela em até 3 semanas |
> | **🎯 Diário · Nadaraya** | um **sinal de fundo** nos últimos 10 pregões, e depois a linha do kernel **vira para cima** | **menor mínima dos 5 pregões** antes da entrada, e não se move | a **linha rápida cruza para baixo**, ou 60 pregões sem sair |
> | **🎯 Semanal · Semáforo N2** | um **sinal de fundo** nas últimas 10 semanas, e depois um **fundo do nível 2 fica fixo** — 5 semanas sem nenhuma mínima menor | **mínima desse fundo**; vai para o preço de entrada quando o lucro iguala o risco | um **topo do nível 3** fica fixo, ou 60 semanas sem sair |
> | **🎯 H4 · Semáforo N2** | um **sinal de fundo** nos últimos 10 candles de 4 horas, e depois um **fundo do nível 2 fica fixo** — 5 candles de 4h sem nenhuma mínima menor | **mínima desse fundo**; vai para o preço de entrada quando o lucro iguala o risco | um **topo do nível 3** fica fixo, ou 60 candles de 4h sem sair |
>
> **O vocabulário, em uma linha cada:**
>
> - **MME9** — média móvel exponencial de 9 períodos. A linha que separa "o preço
>   está acima da média recente" de "abaixo dela".
> - **Semáforo** — marcador de topos e fundos em três níveis, como no MT5. O
>   **nível 2** (13/8/5) é mais sensível e marca viradas menores; o **nível 3**
>   (34/21/12) é mais lento e marca as maiores.
> - **"fica fixo"** — o ponto não muda mais (5 candles sem mínima menor, no nível
>   2). Importa porque o indicador original **repinta**: o fundo que ele desenha
>   hoje pode sumir amanhã. Só o ponto fixo é operável, e é por isso que a entrada
>   vem depois da virada, nunca nela.
> - **Nadaraya** — regressão por kernel (Nadaraya-Watson, Rational Quadratic): uma
>   linha suave que acompanha o preço. Aqui na versão **sem repintura** — o
>   envelope padrão usa candles futuros e, sem eles, não funcionou.
> - **ζ Fundo** — a medida do IMA: o preço está esticado **abaixo** da tendência.
>   Nas Entradas ele é pré-condição, não gatilho.
> - **sinal de fundo** — nenhuma destas regras compra a qualquer momento: todas
>   exigem que algo tenha marcado fundo antes. É o que as diferencia de "comprar
>   porque subiu".
> - **"vai para o preço de entrada"** — o stop móvel (breakeven): assim que o
>   lucro aberto iguala o que estava sendo arriscado, o stop sobe para o preço em
>   que você entrou. Dali em diante a operação não devolve prejuízo, só lucro.
>   Nas regras de semáforo ele existe; na Tendência e no Nadaraya **não** — ali o
>   stop fica parado e quem protege o ganho é a regra de saída, porque stops mais
>   apertados pioraram o resultado nos testes.
> - **60 candles** — toda operação tem prazo: se nada mandou sair até lá, sai
>   assim mesmo. São 60 pregões no diário, 60 semanas no semanal, 60 candles de
>   4 horas no H4.
>
> Detalhe completo de cada uma, com os testes: [metodologia/regras-de-operacao](metodologia/regras-de-operacao).

> [!warning] Simulado não é o mesmo que ao vivo
> 
> Operação **sem 🧪** foi simulada no histórico com as regras de hoje, aplicadas para trás. As regras foram escolhidas olhando esse mesmo histórico, então esses números carregam viés de escolha — eles mostram o que a regra teria feito, não o que ela vai fazer.
> 
> Operação **com 🧪** começou depois de **23/10/2026**, com as regras congeladas. É o único resultado sem nenhum ajuste ao passado, e é por ele que cada regra está sendo julgada.

Todas as operações de cada regra de compra, **simuladas no histórico com as mesmas regras** (antes de 23/10/2026) e do teste ao vivo (🧪, desde 23/10/2026). Cada operação conta no ano em que **saiu**. Cada célula: operações · com lucro (✓) · soma dos % das operações.

> [!info] Por que alguns anos têm muito mais operações
> A **Tendência MME9 diária** opera muito (cerca de 14 vezes por ano) e a **semanal** umas 3 vezes; as **Entradas do método** só operam depois de um sinal de fundo, então ficam anos sem nenhuma operação. O **H4** só tem dados desde 2024. A página [Últimas operações](operacoes/ultimas-operacoes) mostra só as mais recentes de cada regra, por isso lá aparecem quase só 2025 e 2026.

## 🟢 Posições em aberto

_Nenhuma posição aberta agora._

## Resultado por ano

| Ano | Tendência Diário | Tendência Semanal | Diário · Nadaraya | Semanal · Semáforo N2 | H4 · Semáforo N2 | 15 min · IMA ζ Fundo 90% | Total |
|---|---|---|---|---|---|---|---|
| **2026** | **10 op · 5 ✓ · +14,8%** | **5 op · 1 ✓ · +16,8%** | **2 op · 1 ✓ · +11,0%** | **1 op · 1 ✓ · +54,0%** | **8 op · 4 ✓ · +38,0%** | 28 op · 19 ✓ · -9,9% | **54 op · 31 ✓ · +124,7%** |
| **2025** | **14 op · 6 ✓ · +12,1%** | **3 op · 2 ✓ · +0,9%** | **2 op · 1 ✓ · +3,0%** | — | **5 op · 2 ✓ · +15,9%** | **28 op · 19 ✓ · +8,9%** | **52 op · 30 ✓ · +40,8%** |
| **2024** | 16 op · 5 ✓ · -0,4% | 7 op · 3 ✓ · -2,0% | **7 op · 3 ✓ · +8,8%** | **3 op · 1 ✓ · +4,6%** | **10 op · 3 ✓ · +11,6%** | **34 op · 25 ✓ · +7,8%** | **77 op · 40 ✓ · +30,3%** |
| **2023** | **18 op · 6 ✓ · +6,3%** | 1 op · 0 ✓ · -1,6% | 2 op · 1 ✓ · -1,0% | **1 op · 1 ✓ · +3,8%** | — | **31 op · 19 ✓ · +12,8%** | **53 op · 27 ✓ · +20,3%** |
| **2022** | **14 op · 5 ✓ · +11,3%** | 3 op · 2 ✓ · -2,4% | **6 op · 3 ✓ · +6,1%** | 1 op · 0 ✓ · +0,0% | — | **29 op · 16 ✓ · +8,2%** | **53 op · 26 ✓ · +23,3%** |
| **2021** | **11 op · 4 ✓ · +16,3%** | **3 op · 2 ✓ · +10,1%** | **2 op · 1 ✓ · +13,7%** | **1 op · 1 ✓ · +53,0%** | — | **5 op · 4 ✓ · +4,6%** | **22 op · 12 ✓ · +97,8%** |
| **2020** | **14 op · 5 ✓ · +18,6%** | **2 op · 2 ✓ · +28,4%** | **3 op · 1 ✓ · +20,1%** | — | — | — | **19 op · 8 ✓ · +67,2%** |
| **2019** | **15 op · 4 ✓ · +11,5%** | 5 op · 2 ✓ · -3,8% | **6 op · 3 ✓ · +8,2%** | **2 op · 2 ✓ · +23,3%** | — | — | **28 op · 11 ✓ · +39,2%** |
| **2018** | **14 op · 5 ✓ · +22,7%** | **5 op · 2 ✓ · +5,9%** | **4 op · 1 ✓ · +7,3%** | — | — | — | **23 op · 8 ✓ · +35,9%** |
| **2017** | **12 op · 5 ✓ · +18,3%** | **3 op · 2 ✓ · +15,2%** | 1 op · 0 ✓ · -3,0% | **2 op · 2 ✓ · +78,4%** | — | — | **18 op · 9 ✓ · +108,9%** |
| **2016** | **15 op · 4 ✓ · +17,7%** | **4 op · 2 ✓ · +21,4%** | **4 op · 2 ✓ · +35,0%** | 1 op · 0 ✓ · -9,1% | — | — | **24 op · 8 ✓ · +64,9%** |
| **2015** | 18 op · 5 ✓ · -9,9% | 3 op · 1 ✓ · -3,5% | **2 op · 1 ✓ · +5,7%** | 1 op · 0 ✓ · +0,0% | — | — | 24 op · 7 ✓ · -7,6% |
| **2014** | **12 op · 5 ✓ · +6,5%** | **3 op · 2 ✓ · +4,3%** | 2 op · 0 ✓ · -4,6% | 2 op · 0 ✓ · -6,3% | — | — | 19 op · 7 ✓ · -0,0% |
| **2013** | **13 op · 6 ✓ · +7,5%** | 4 op · 2 ✓ · -1,0% | **5 op · 2 ✓ · +0,8%** | 2 op · 0 ✓ · -7,1% | — | — | **24 op · 10 ✓ · +0,2%** |
| **2012** | **10 op · 4 ✓ · +18,7%** | **3 op · 2 ✓ · +11,1%** | 1 op · 0 ✓ · -4,3% | 1 op · 0 ✓ · +0,0% | — | — | **15 op · 6 ✓ · +25,5%** |
| **2011** | 20 op · 4 ✓ · -11,8% | 5 op · 1 ✓ · -13,7% | 4 op · 1 ✓ · -6,2% | **2 op · 1 ✓ · +2,9%** | — | — | 31 op · 7 ✓ · -28,8% |
| **2010** | **13 op · 8 ✓ · +10,6%** | **3 op · 2 ✓ · +18,9%** | **4 op · 3 ✓ · +6,1%** | **1 op · 1 ✓ · +85,0%** | — | — | **21 op · 14 ✓ · +120,6%** |
| **2009** | **12 op · 9 ✓ · +41,2%** | **2 op · 1 ✓ · +13,3%** | **1 op · 1 ✓ · +23,4%** | — | — | — | **15 op · 11 ✓ · +77,9%** |
| **2008** | 17 op · 5 ✓ · -17,0% | **2 op · 1 ✓ · +1,1%** | **3 op · 2 ✓ · +8,7%** | 1 op · 0 ✓ · -16,5% | — | — | 23 op · 8 ✓ · -23,7% |
| **2007** | **14 op · 9 ✓ · +33,4%** | **4 op · 3 ✓ · +45,0%** | **3 op · 2 ✓ · +35,0%** | **1 op · 1 ✓ · +54,0%** | — | — | **22 op · 15 ✓ · +167,4%** |
| **2006** | **17 op · 7 ✓ · +22,2%** | **2 op · 1 ✓ · +40,0%** | **4 op · 2 ✓ · +39,3%** | — | — | — | **23 op · 10 ✓ · +101,5%** |
| **2005** | **17 op · 7 ✓ · +17,1%** | **3 op · 2 ✓ · +3,8%** | 1 op · 0 ✓ · -4,4% | **1 op · 1 ✓ · +29,7%** | — | — | **22 op · 10 ✓ · +46,2%** |
| **2004** | **15 op · 6 ✓ · +19,8%** | **4 op · 2 ✓ · +56,7%** | 4 op · 1 ✓ · -22,7% | **1 op · 1 ✓ · +122,6%** | — | — | **24 op · 10 ✓ · +176,4%** |
| **2003** | **11 op · 9 ✓ · +66,6%** | **2 op · 1 ✓ · +17,5%** | **2 op · 2 ✓ · +59,1%** | — | — | — | **15 op · 12 ✓ · +143,2%** |
| **2002** | **13 op · 8 ✓ · +9,5%** | 3 op · 0 ✓ · -2,8% | 2 op · 1 ✓ · -6,3% | 2 op · 1 ✓ · -2,7% | — | — | 20 op · 10 ✓ · -2,3% |
| **2001** | **15 op · 4 ✓ · +21,7%** | 4 op · 1 ✓ · -12,9% | **3 op · 1 ✓ · +13,2%** | 2 op · 0 ✓ · -9,9% | — | — | **24 op · 6 ✓ · +12,0%** |
| **2000** | **11 op · 3 ✓ · +3,4%** | 2 op · 1 ✓ · -1,2% | **1 op · 1 ✓ · +7,9%** | — | — | — | **14 op · 5 ✓ · +10,1%** |
| **Total** | **381 op · 153 ✓ · +388,7%** | **90 op · 43 ✓ · +265,7%** | **81 op · 37 ✓ · +259,9%** | **29 op · 14 ✓ · +459,5%** | **23 op · 9 ✓ · +65,6%** | **155 op · 102 ✓ · +32,5%** | **759 op · 358 ✓ · +1471,8%** |

*A soma dos % é só um resumo: as regras podem estar posicionadas ao mesmo tempo e não formam uma carteira. Índice à vista, custo de 0,05% por operação.*

## Cada regra

| Regra | Operações | Por ano | Com lucro | Média | Melhor | Pior | Anos positivos |
|---|---|---|---|---|---|---|---|
| Tendência Diário | 381 | 14.1 | 40% | +1,0% | +22,4% | -10,0% | 23 de 27 |
| Tendência Semanal | 90 | 3.3 | 48% | +3,0% | +60,2% | -10,0% | 17 de 27 |
| Diário · Nadaraya | 81 | 3.0 | 46% | +3,2% | +36,6% | -11,2% | 19 de 27 |
| Semanal · Semáforo N2 | 29 | 1.1 | 48% | +15,8% | +122,6% | -16,5% | 11 de 20 |
| H4 · Semáforo N2 | 23 | 7.7 | 39% | +2,9% | +14,9% | -1,9% | 3 de 3 |
| 15 min · IMA ζ Fundo 90% | 155 | 25.8 | 66% | +0,2% | +4,0% | -13,7% | 5 de 6 |

## Todas as operações, ano a ano

<details><summary><b>2026</b> — 54 operações, soma +124,7%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 17/02/25 a 127.128 | semana de 13/04/26 a 195.734 | **+54,0%** | limite de 60 candles |
| Tendência Semanal | 12/08/25 a 137.007 | 19/03/26 a 177.322 | **+29,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 20/10/25 a 144.509 | 19/01/26 a 164.849 | **+14,1%** | limite de 60 candles |
| H4 · Semáforo N2 | 11/12/25 14h a 159.679 | 28/01/26 14h a 183.446 | **+14,9%** | limite de 60 candles |
| Tendência Diário | 26/12/25 a 160.456 | 02/03/26 a 188.478 | **+17,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 02/01/26 11:45 a 161.019 | 06/01/26 11:00 a 163.994 | **+1,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 13/01/26 14:30 a 162.095 | 15/01/26 10:15 a 165.390 | **+2,0%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 28/01/26 17:00 a 184.044 | 03/02/26 10:30 a 185.462 | **+0,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 04/02/26 11:00 a 183.771 | 10/02/26 12:00 a 186.268 | **+1,4%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 13/02/26 12:00 a 184.466 | 23/02/26 16:00 a 188.885 | **+2,4%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 02/03/26 10:15 a 187.738 | 04/03/26 11:00 a 184.930 | **-1,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 05/03/26 16:15 a 180.438 | 06/03/26 16:45 a 179.749 | **-0,4%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 17/03/26 15:30 a 180.184 | 18/03/26 15:30 a 181.005 | **+0,5%** | ζ Topo cruzou 45% |
| Tendência Diário | 25/03/26 a 182.973 | 23/04/26 a 192.687 | **+5,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| H4 · Semáforo N2 | 25/03/26 10h a 185.486 | 23/04/26 10h a 192.517 | **+3,8%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Semanal | 31/03/26 a 186.401 | 07/05/26 a 184.504 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 01/04/26 16:45 a 187.953 | 06/04/26 12:45 a 188.374 | **+0,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 15/04/26 14:45 a 197.398 | 23/04/26 12:45 a 192.153 | **-2,7%** | limite de 132 velas |
| H4 · Semáforo N2 | 05/05/26 10h a 186.583 | 07/05/26 10h a 186.583 | **+0,0%** | stop no preço de entrada |
| 15 min · IMA ζ Fundo 90% | 07/05/26 14:45 a 183.591 | 08/05/26 13:45 a 184.606 | **+0,6%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 11/05/26 14:30 a 182.082 | 18/05/26 10:00 a 177.110 | **-2,7%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 03/06/26 13:30 a 170.522 | 10/06/26 16:00 a 168.420 | **-1,2%** | ζ Topo cruzou 45% |
| Tendência Diário | 12/06/26 a 171.927 | 16/06/26 a 169.993 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| H4 · Semáforo N2 | 12/06/26 14h a 171.134 | 15/06/26 14h a 171.134 | **+0,0%** | stop no preço de entrada |
| 15 min · IMA ζ Fundo 90% | 18/06/26 13:30 a 168.099 | 23/06/26 13:15 a 171.416 | **+2,0%** | ζ Topo cruzou 45% |
| Tendência Diário | 23/06/26 a 170.750 | 08/07/26 a 171.417 | **+0,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 01/07/26 10:30 a 171.355 | 03/07/26 12:30 a 174.472 | **+1,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 06/07/26 11:00 a 172.023 | 09/07/26 12:00 a 172.578 | **+0,3%** | ζ Topo cruzou 45% |
| Tendência Diário | 10/07/26 a 172.933 | 17/07/26 a 173.537 | **+0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 13/07/26 a 177.868 | 20/07/26 a 173.285 | **-2,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 17/07/26 13:00 a 174.229 | 22/07/26 12:00 a 175.660 | **+0,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 23/07/26 a 177.641 | 30/07/26 a 173.885 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 24/07/26 12:15 a 175.028 | 27/07/26 14:45 a 174.984 | **-0,0%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 29/07/26 11:30 a 174.854 | 30/07/26 13:00 a 175.705 | **+0,5%** | ζ Topo cruzou 45% |
| Tendência Diário | 31/07/26 a 177.159 | 07/08/26 a 175.515 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 04/08/26 a 178.719 | 10/08/26 a 172.131 | **-3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 05/08/26 16:15 a 178.033 | 12/08/26 14:15 a 167.975 | **-5,6%** | limite de 132 velas |
| H4 · Semáforo N2 | 19/08/26 10h a 168.034 | 16/09/26 10h a 185.896 | **+10,6%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 24/08/26 a 171.980 | 24/09/26 a 185.676 | **+8,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 25/08/26 a 174.577 | 29/10/26 a 169.186 | **-3,1%** | saída do método (linha rápida cruzou para baixo) |
| 15 min · IMA ζ Fundo 90% | 28/08/26 14:30 a 174.614 | 01/09/26 12:00 a 180.495 | **+3,4%** | ζ Topo cruzou 45% |
| Tendência Semanal | 31/08/26 a 176.421 | 03/11/26 a 167.008 | **-5,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 09/09/26 13:00 a 185.363 | 16/09/26 11:00 a 185.397 | **+0,0%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 16/09/26 12:00 a 185.996 | 17/09/26 14:15 a 186.357 | **+0,2%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 21/09/26 14h a 186.753 | 25/09/26 10h a 183.242 | **-1,9%** | stop |
| 15 min · IMA ζ Fundo 90% | 24/09/26 13:00 a 184.397 | 30/09/26 10:00 a 186.084 | **+0,9%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 01/10/26 14h a 187.243 | 20/10/26 10h a 208.658 | **+11,4%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 02/10/26 a 187.835 | 29/10/26 a 169.052 | **-10,0%** | stop de segurança (−10%) |
| 15 min · IMA ζ Fundo 90% | 07/10/26 11:15 a 205.220 | 14/10/26 16:15 a 206.404 | **+0,6%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 22/10/26 13:45 a 203.682 | 27/10/26 16:30 a 175.687 | **-13,7%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 🧪 | 28/10/26 14h a 170.947 | 29/10/26 10h a 169.516 | **-0,8%** | stop |
| 15 min · IMA ζ Fundo 90% 🧪 | 16/11/26 16:00 a 168.763 | 17/11/26 13:15 a 171.059 | **+1,4%** | ζ Topo cruzou 45% |
| Tendência Diário 🧪 | 27/11/26 a 177.025 | 03/12/26 a 172.622 | **-2,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% 🧪 | 02/12/26 11:45 a 173.560 | 08/12/26 11:45 a 167.512 | **-3,5%** | limite de 132 velas |

</details>

<details><summary><b>2025</b> — 52 operações, soma +40,8%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| 15 min · IMA ζ Fundo 90% | 03/01/25 14:00 a 118.886 | 06/01/25 12:00 a 120.092 | **+1,0%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 08/01/25 10h a 119.916 | 14/01/25 10h a 118.454 | **-1,2%** | stop |
| Tendência Diário | 20/01/25 a 122.988 | 13/02/25 a 124.116 | **+0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 23/01/25 17:30 a 122.431 | 27/01/25 12:00 a 123.824 | **+1,1%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 04/02/25 14:00 a 125.552 | 06/02/25 17:15 a 126.169 | **+0,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 07/02/25 15:30 a 125.064 | 10/02/25 12:15 a 125.532 | **+0,4%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 12/02/25 13:00 a 124.362 | 14/02/25 12:15 a 126.670 | **+1,9%** | ζ Topo cruzou 45% |
| Tendência Semanal | 14/02/25 a 127.532 | 07/03/25 a 122.659 | **-3,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 17/02/25 a 128.482 | 26/02/25 a 125.162 | **-2,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 21/02/25 11:45 a 127.028 | 27/02/25 12:45 a 124.661 | **-1,9%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 28/02/25 13:30 a 123.786 | 06/03/25 12:15 a 123.772 | **-0,0%** | ζ Topo cruzou 45% |
| Tendência Diário | 14/03/25 a 125.774 | 01/04/25 a 130.115 | **+3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 14/03/25 a 125.822 | 07/04/25 a 126.466 | **+0,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 21/03/25 15:15 a 132.012 | 25/03/25 13:00 a 133.212 | **+0,9%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 28/03/25 14:30 a 131.627 | 01/04/25 14:30 a 131.936 | **+0,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 04/04/25 10:30 a 127.409 | 09/04/25 15:30 a 127.324 | **-0,1%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 11/04/25 14h a 128.013 | 28/05/25 14h a 139.059 | **+8,6%** | limite de 60 candles |
| Diário · Nadaraya | 14/04/25 a 129.454 | 09/06/25 a 135.699 | **+4,8%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 22/04/25 a 130.091 | 06/05/25 a 133.390 | **+2,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 22/04/25 a 130.091 | 14/07/25 a 135.528 | **+4,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 30/04/25 12:15 a 134.278 | 08/05/25 10:15 a 135.979 | **+1,3%** | limite de 132 velas |
| Tendência Diário | 13/05/25 a 137.635 | 22/05/25 a 137.538 | **-0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 20/05/25 11:15 a 139.304 | 26/05/25 10:15 a 138.122 | **-0,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 27/05/25 a 138.800 | 02/06/25 a 136.726 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 04/06/25 15:30 a 136.780 | 09/06/25 16:45 a 135.699 | **-0,8%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 11/06/25 14h a 137.180 | 10/07/25 10h a 137.180 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 12/06/25 a 137.531 | 23/06/25 a 136.815 | **-0,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 12/06/25 a 137.800 | 15/07/25 a 135.250 | **-1,9%** | saída do método (linha rápida cruzou para baixo) |
| 15 min · IMA ζ Fundo 90% | 20/06/25 11:00 a 137.693 | 24/06/25 12:30 a 137.998 | **+0,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 25/06/25 15:30 a 135.891 | 30/06/25 13:45 a 138.278 | **+1,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 01/07/25 a 139.103 | 10/07/25 a 137.299 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 07/07/25 13:45 a 139.442 | 14/07/25 10:45 a 135.523 | **-2,8%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 18/07/25 14:45 a 133.555 | 21/07/25 12:45 a 134.759 | **+0,9%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 28/07/25 15:00 a 131.791 | 29/07/25 14:00 a 133.280 | **+1,1%** | ζ Topo cruzou 45% |
| Tendência Diário | 07/08/25 a 135.241 | 21/08/25 a 133.997 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 13/08/25 12:45 a 136.834 | 18/08/25 12:30 a 137.898 | **+0,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 25/08/25 a 138.072 | 02/10/25 a 145.193 | **+5,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 02/09/25 11:00 a 140.745 | 08/09/25 16:00 a 141.872 | **+0,8%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 16/09/25 14:15 a 143.929 | 17/09/25 12:45 a 145.196 | **+0,9%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 22/09/25 12:15 a 144.624 | 23/09/25 13:00 a 146.743 | **+1,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 02/10/25 12:45 a 143.713 | 09/10/25 10:45 a 142.258 | **-1,0%** | limite de 132 velas |
| H4 · Semáforo N2 | 09/10/25 14h a 141.800 | 10/10/25 10h a 141.035 | **-0,5%** | stop |
| H4 · Semáforo N2 | 15/10/25 10h a 142.560 | 19/11/25 10h a 155.499 | **+9,1%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 16/10/25 a 142.905 | 17/10/25 a 141.446 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 20/10/25 a 143.425 | 21/11/25 a 155.212 | **+8,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 03/11/25 16:45 a 150.172 | 05/11/25 12:15 a 152.456 | **+1,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 17/11/25 11:45 a 157.690 | 24/11/25 11:15 a 155.638 | **-1,3%** | ζ Topo cruzou 45% |
| Tendência Diário | 26/11/25 a 156.373 | 09/12/25 a 157.007 | **+0,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 05/12/25 15:15 a 159.608 | 11/12/25 16:15 a 159.543 | **-0,0%** | limite de 132 velas |
| Tendência Diário | 11/12/25 a 159.691 | 17/12/25 a 158.558 | **-0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 17/12/25 11:00 a 156.548 | 18/12/25 14:00 a 157.863 | **+0,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 22/12/25 10:30 a 158.044 | 22/12/25 17:15 a 158.207 | **+0,1%** | ζ Topo cruzou 45% |

</details>

<details><summary><b>2024</b> — 77 operações, soma +30,3%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Diário · Nadaraya | 10/10/23 a 116.737 | 10/01/24 a 130.841 | **+12,1%** | limite de 60 candles |
| Tendência Semanal | 06/11/23 a 118.502 | 22/01/24 a 126.533 | **+6,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 06/11/23 a 120.636 | semana de 18/03/24 a 127.027 | **+5,3%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 12/12/23 a 127.289 | 05/01/24 a 131.024 | **+2,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 02/01/24 11:15 a 133.375 | 03/01/24 17:00 a 133.159 | **-0,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 04/01/24 16:00 a 131.029 | 05/01/24 13:00 a 132.267 | **+0,9%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 16/01/24 15:15 a 129.469 | 22/01/24 16:15 a 126.133 | **-2,6%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 22/01/24 17:15 a 126.570 | 23/01/24 13:15 a 127.518 | **+0,7%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 30/01/24 13:00 a 127.316 | 31/01/24 13:00 a 128.780 | **+1,1%** | ζ Topo cruzou 45% |
| Tendência Semanal | 31/01/24 a 129.446 | 05/02/24 a 126.628 | **-2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/02/24 a 128.481 | 05/02/24 a 126.628 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 02/02/24 14:00 a 126.629 | 06/02/24 10:45 a 129.423 | **+2,2%** | ζ Topo cruzou 45% |
| Tendência Diário | 07/02/24 a 130.417 | 09/02/24 a 127.912 | **-1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 20/02/24 a 129.069 | 04/03/24 a 128.669 | **-0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 20/02/24 a 129.069 | 12/04/24 a 126.181 | **-2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 23/02/24 14:15 a 129.572 | 27/02/24 10:45 a 130.952 | **+1,1%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 29/02/24 10:00 a 129.634 | 05/03/24 12:15 a 128.642 | **-0,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 11/03/24 11:45 a 126.862 | 12/03/24 12:45 a 127.479 | **+0,5%** | ζ Topo cruzou 45% |
| Diário · Nadaraya | 20/03/24 a 129.125 | 27/03/24 a 126.272 | **-2,2%** | stop |
| 15 min · IMA ζ Fundo 90% | 20/03/24 11:15 a 127.478 | 20/03/24 16:45 a 129.125 | **+1,3%** | ζ Topo cruzou 45% |
| Tendência Diário | 21/03/24 a 129.210 | 25/03/24 a 126.879 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 27/03/24 11:45 a 126.750 | 28/03/24 13:00 a 128.160 | **+1,1%** | ζ Topo cruzou 45% |
| Tendência Diário | 28/03/24 a 127.756 | 02/04/24 a 126.772 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/04/24 a 127.654 | 11/04/24 a 127.732 | **+0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| H4 · Semáforo N2 | 05/04/24 14h a 126.946 | 12/04/24 10h a 126.946 | **+0,0%** | stop no preço de entrada |
| 15 min · IMA ζ Fundo 90% | 12/04/24 12:00 a 126.757 | 19/04/24 10:00 a 124.374 | **-1,9%** | limite de 132 velas |
| H4 · Semáforo N2 | 23/04/24 10h a 125.572 | 15/05/24 10h a 128.201 | **+2,1%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 29/04/24 a 126.826 | 21/05/24 a 127.488 | **+0,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 29/04/24 a 127.352 | 27/05/24 a 124.496 | **-2,2%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 06/05/24 a 128.787 | 27/05/24 a 124.259 | **-3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 09/05/24 11:45 a 127.717 | 15/05/24 16:45 a 128.028 | **+0,2%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 22/05/24 10:45 a 126.721 | 24/05/24 13:45 a 124.701 | **-1,6%** | ζ Topo cruzou 45% |
| Semanal · Semáforo N2 | semana de 20/05/24 a 124.306 | semana de 27/05/24 a 123.397 | **-0,7%** | stop |
| 15 min · IMA ζ Fundo 90% | 29/05/24 10:45 a 122.807 | 29/05/24 16:30 a 122.938 | **+0,1%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 04/06/24 12:00 a 121.273 | 06/06/24 11:45 a 122.551 | **+1,1%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 06/06/24 14h a 122.940 | 07/06/24 14h a 120.878 | **-1,7%** | stop |
| 15 min · IMA ζ Fundo 90% | 10/06/24 10:00 a 120.690 | 11/06/24 11:15 a 121.572 | **+0,7%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 17/06/24 11:30 a 118.844 | 17/06/24 15:00 a 119.266 | **+0,4%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 19/06/24 14h a 120.340 | 25/07/24 14h a 126.108 | **+4,8%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 24/06/24 a 121.607 | 19/07/24 a 127.523 | **+4,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 25/06/24 13:45 a 122.217 | 27/06/24 10:45 a 123.728 | **+1,2%** | ζ Topo cruzou 45% |
| Diário · Nadaraya | 27/06/24 a 124.308 | 05/08/24 a 125.270 | **+0,8%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 01/07/24 a 124.500 | 05/08/24 a 125.731 | **+1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 10/07/24 16:15 a 127.238 | 17/07/24 14:15 a 129.528 | **+1,8%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 18/07/24 11:00 a 128.577 | 22/07/24 13:30 a 128.049 | **-0,4%** | ζ Topo cruzou 45% |
| Semanal · Semáforo N2 | semana de 22/07/24 a 127.492 | semana de 04/11/24 a 127.492 | **+0,0%** | stop no preço de entrada |
| H4 · Semáforo N2 | 29/07/24 14h a 127.025 | 02/08/24 10h a 127.025 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 01/08/24 a 127.853 | 05/08/24 a 125.731 | **-1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 02/08/24 13:30 a 126.059 | 06/08/24 13:30 a 126.130 | **+0,1%** | ζ Topo cruzou 45% |
| Diário · Nadaraya | 07/08/24 a 127.514 | 17/09/24 a 134.960 | **+5,8%** | saída do método (linha rápida cruzou para baixo) |
| H4 · Semáforo N2 | 07/08/24 14h a 127.369 | 05/09/24 14h a 136.457 | **+7,1%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 08/08/24 a 127.517 | 03/09/24 a 134.497 | **+5,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 12/08/24 a 130.631 | 23/09/24 a 130.907 | **+0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 15/08/24 16:15 a 134.207 | 19/08/24 14:45 a 135.989 | **+1,3%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 22/08/24 10:45 a 135.676 | 28/08/24 15:45 a 137.222 | **+1,1%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 30/08/24 10:30 a 135.355 | 04/09/24 10:45 a 136.173 | **+0,6%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 19/09/24 16:30 a 133.233 | 24/09/24 10:30 a 133.073 | **-0,1%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 25/09/24 14h a 131.597 | 03/10/24 10h a 131.597 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 27/09/24 a 133.313 | 04/10/24 a 131.176 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 02/10/24 a 133.923 | 08/10/24 a 131.156 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 03/10/24 11:30 a 131.298 | 08/10/24 14:30 a 131.458 | **+0,1%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 11/10/24 12:00 a 129.993 | 14/10/24 14:15 a 130.815 | **+0,6%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 15/10/24 14h a 130.762 | 17/10/24 10h a 130.762 | **+0,0%** | stop no preço de entrada |
| 15 min · IMA ζ Fundo 90% | 17/10/24 13:15 a 130.432 | 21/10/24 10:15 a 130.847 | **+0,3%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 22/10/24 11:45 a 129.445 | 24/10/24 16:45 a 130.067 | **+0,5%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 25/10/24 14h a 129.956 | 31/10/24 14h a 129.956 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 29/10/24 a 131.421 | 01/11/24 a 129.642 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 01/11/24 12:15 a 128.913 | 04/11/24 12:30 a 130.508 | **+1,2%** | ζ Topo cruzou 45% |
| Tendência Diário | 05/11/24 a 130.609 | 08/11/24 a 129.406 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 08/11/24 13:15 a 127.333 | 14/11/24 11:15 a 128.265 | **+0,7%** | ζ Topo cruzou 45% |
| H4 · Semáforo N2 | 18/11/24 14h a 127.834 | 21/11/24 10h a 126.869 | **-0,8%** | stop |
| Tendência Diário | 25/11/24 a 129.126 | 28/11/24 a 127.667 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 26/11/24 a 129.922 | 28/11/24 a 126.594 | **-2,6%** | stop |
| 15 min · IMA ζ Fundo 90% | 27/11/24 16:15 a 128.020 | 02/12/24 10:45 a 125.214 | **-2,2%** | ζ Topo cruzou 45% |
| Tendência Diário | 10/12/24 a 127.542 | 13/12/24 a 125.829 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 11/12/24 a 129.593 | 12/12/24 a 125.833 | **-2,9%** | stop |
| 15 min · IMA ζ Fundo 90% | 12/12/24 15:00 a 126.311 | 18/12/24 16:00 a 121.693 | **-3,7%** | limite de 132 velas |

</details>

<details><summary><b>2023</b> — 53 operações, soma +20,3%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 15/08/22 a 111.496 | semana de 09/10/23 a 115.754 | **+3,8%** | limite de 60 candles |
| Tendência Diário | 21/12/22 a 107.792 | 03/01/23 a 105.981 | **-1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 23/12/22 a 109.698 | 08/02/23 a 109.882 | **+0,2%** | saída do método (linha rápida cruzou para baixo) |
| 15 min · IMA ζ Fundo 90% | 26/12/22 10:30 a 108.719 | 02/01/23 11:30 a 106.307 | **-2,2%** | limite de 132 velas |
| Tendência Semanal | 28/12/22 a 109.994 | 06/02/23 a 108.185 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 03/01/23 10:00 a 105.924 | 05/01/23 12:30 a 107.055 | **+1,1%** | ζ Topo cruzou 45% |
| Tendência Diário | 06/01/23 a 107.743 | 30/01/23 a 112.044 | **+4,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 13/01/23 13:00 a 110.804 | 17/01/23 12:30 a 110.687 | **-0,1%** | ζ Topo cruzou 45% |
| Tendência Diário | 01/02/23 a 113.581 | 02/02/23 a 110.729 | **-2,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 01/02/23 12:45 a 111.671 | 02/02/23 11:00 a 112.511 | **+0,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 03/02/23 14:15 a 109.617 | 06/02/23 17:45 a 108.722 | **-0,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 14/02/23 14:15 a 108.157 | 15/02/23 12:45 a 109.032 | **+0,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 16/02/23 a 110.210 | 24/02/23 a 106.720 | **-3,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 22/02/23 17:00 a 106.926 | 01/03/23 10:00 a 105.217 | **-1,6%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 01/03/23 12:15 a 103.565 | 02/03/23 11:15 a 104.284 | **+0,7%** | ζ Topo cruzou 45% |
| Tendência Diário | 09/03/23 a 106.721 | 10/03/23 a 105.053 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 10/03/23 13:00 a 104.436 | 16/03/23 10:45 a 103.411 | **-1,0%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 23/03/23 16:30 a 97.769 | 28/03/23 10:45 a 100.523 | **+2,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 29/03/23 a 101.559 | 20/04/23 a 103.604 | **+2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 18/04/23 13:45 a 105.992 | 26/04/23 10:30 a 103.076 | **-2,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 02/05/23 a 104.432 | 03/05/23 a 101.569 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/05/23 a 105.306 | 31/05/23 a 108.552 | **+3,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 15/05/23 11:15 a 108.610 | 19/05/23 11:30 a 110.556 | **+1,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 22/05/23 14:15 a 110.580 | 25/05/23 15:15 a 110.305 | **-0,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 29/05/23 11:15 a 110.461 | 01/06/23 14:15 a 110.460 | **-0,0%** | ζ Topo cruzou 45% |
| Tendência Diário | 02/06/23 a 110.745 | 27/06/23 a 117.491 | **+6,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 13/06/23 14:00 a 117.049 | 20/06/23 12:00 a 118.812 | **+1,5%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 22/06/23 14:45 a 118.331 | 29/06/23 12:45 a 118.265 | **-0,1%** | limite de 132 velas |
| Tendência Diário | 30/06/23 a 118.623 | 11/07/23 a 117.814 | **-0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 06/07/23 13:45 a 117.509 | 07/07/23 14:45 a 119.345 | **+1,6%** | ζ Topo cruzou 45% |
| Diário · Nadaraya | 17/07/23 a 118.219 | 14/08/23 a 116.810 | **-1,2%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 18/07/23 a 118.302 | 19/07/23 a 117.324 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 18/07/23 15:30 a 117.941 | 21/07/23 12:15 a 120.155 | **+1,9%** | ζ Topo cruzou 45% |
| Tendência Diário | 21/07/23 a 118.290 | 28/07/23 a 119.825 | **+1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 27/07/23 15:45 a 120.502 | 31/07/23 12:00 a 121.999 | **+1,2%** | ζ Topo cruzou 45% |
| Tendência Diário | 31/07/23 a 120.660 | 04/08/23 a 120.365 | **-0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 02/08/23 11:00 a 120.529 | 03/08/23 11:45 a 121.097 | **+0,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 04/08/23 11:15 a 120.774 | 10/08/23 16:15 a 118.223 | **-2,1%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 17/08/23 12:15 a 115.415 | 18/08/23 13:00 a 115.627 | **+0,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 21/08/23 13:45 a 114.413 | 22/08/23 12:00 a 115.529 | **+1,0%** | ζ Topo cruzou 45% |
| Tendência Diário | 24/08/23 a 118.135 | 08/09/23 a 115.979 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 25/08/23 11:45 a 115.619 | 28/08/23 16:45 a 117.121 | **+1,3%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 04/09/23 13:30 a 117.969 | 05/09/23 15:30 a 117.772 | **-0,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 08/09/23 13:15 a 115.253 | 11/09/23 16:30 a 116.974 | **+1,5%** | ζ Topo cruzou 45% |
| Tendência Diário | 12/09/23 a 117.131 | 22/09/23 a 116.013 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 06/10/23 10:15 a 112.357 | 06/10/23 15:45 a 114.363 | **+1,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 10/10/23 a 115.219 | 19/10/23 a 113.952 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 18/10/23 11:45 a 114.468 | 24/10/23 12:30 a 113.583 | **-0,8%** | ζ Topo cruzou 45% |
| Tendência Diário | 27/10/23 a 114.886 | 30/10/23 a 112.953 | **-1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/11/23 a 115.433 | 07/12/23 a 125.614 | **+8,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 09/11/23 17:30 a 118.951 | 14/11/23 12:30 a 122.982 | **+3,4%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 21/11/23 15:30 a 125.265 | 27/11/23 16:30 a 125.608 | **+0,3%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 07/12/23 10:00 a 126.094 | 08/12/23 12:45 a 126.954 | **+0,7%** | ζ Topo cruzou 45% |

</details>

<details><summary><b>2022</b> — 53 operações, soma +23,3%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Tendência Diário | 03/12/21 a 104.467 | 21/02/22 a 112.701 | **+7,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 03/12/21 a 105.070 | 03/01/22 a 103.922 | **-1,1%** | saída do método (linha rápida cruzou para baixo) |
| 15 min · IMA ζ Fundo 90% | 05/01/22 12:15 a 102.873 | 07/01/22 15:45 a 102.362 | **-0,5%** | ζ Topo cruzou 45% |
| Semanal · Semáforo N2 | semana de 03/01/22 a 102.719 | semana de 09/05/22 a 102.719 | **+0,0%** | stop no preço de entrada |
| Diário · Nadaraya | 12/01/22 a 105.686 | 14/03/22 a 109.928 | **+4,0%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 19/01/22 a 107.062 | 25/04/22 a 110.591 | **+3,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 24/01/22 10:00 a 108.561 | 25/01/22 16:00 a 109.853 | **+1,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 08/02/22 10:45 a 111.147 | 08/02/22 15:30 a 111.966 | **+0,7%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 17/02/22 10:30 a 114.981 | 23/02/22 11:30 a 113.082 | **-1,7%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 23/02/22 17:30 a 111.953 | 25/02/22 11:45 a 111.250 | **-0,6%** | ζ Topo cruzou 45% |
| Tendência Diário | 02/03/22 a 113.143 | 08/03/22 a 111.140 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 10/03/22 13:45 a 112.931 | 16/03/22 11:30 a 110.816 | **-1,9%** | ζ Topo cruzou 45% |
| Tendência Diário | 11/03/22 a 114.051 | 14/03/22 a 111.332 | **-2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 17/03/22 a 113.076 | 20/04/22 a 114.344 | **+1,1%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 18/03/22 a 113.088 | 06/04/22 a 118.794 | **+5,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 25/03/22 15:30 a 119.054 | 01/04/22 13:30 a 121.182 | **+1,8%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 04/04/22 12:15 a 120.941 | 07/04/22 16:00 a 119.132 | **-1,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 11/04/22 12:00 a 117.212 | 12/04/22 11:00 a 117.742 | **+0,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 22/04/22 11:15 a 112.284 | 25/04/22 16:45 a 110.685 | **-1,4%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 02/05/22 12:15 a 105.470 | 03/05/22 11:30 a 107.043 | **+1,5%** | ζ Topo cruzou 45% |
| Tendência Diário | 16/05/22 a 108.685 | 19/05/22 a 106.038 | **-2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 18/05/22 15:45 a 106.038 | 23/05/22 12:45 a 110.296 | **+4,0%** | ζ Topo cruzou 45% |
| Tendência Diário | 20/05/22 a 108.520 | 07/06/22 a 110.015 | **+1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 24/05/22 11:15 a 108.948 | 25/05/22 12:30 a 110.394 | **+1,3%** | ζ Topo cruzou 45% |
| Tendência Semanal | 30/05/22 a 112.441 | 17/06/22 a 101.197 | **-10,0%** | stop de segurança (−10%) |
| 15 min · IMA ζ Fundo 90% | 03/06/22 11:15 a 111.572 | 09/06/22 16:15 a 107.321 | **-3,8%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 10/06/22 10:30 a 105.172 | 14/06/22 14:30 a 102.008 | **-3,0%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 17/06/22 12:30 a 99.109 | 20/06/22 12:30 a 100.334 | **+1,2%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 30/06/22 11:15 a 97.919 | 06/07/22 16:15 a 98.878 | **+1,0%** | limite de 132 velas |
| Tendência Diário | 08/07/22 a 101.420 | 12/07/22 a 97.854 | **-3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 14/07/22 15:00 a 96.115 | 18/07/22 12:00 a 98.063 | **+2,0%** | ζ Topo cruzou 45% |
| Tendência Diário | 20/07/22 a 98.346 | 31/08/22 a 110.103 | **+12,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 25/07/22 a 100.270 | 13/09/22 a 110.794 | **+10,5%** | saída do método (linha rápida cruzou para baixo) |
| 15 min · IMA ζ Fundo 90% | 01/08/22 15:45 a 102.398 | 04/08/22 16:45 a 105.892 | **+3,4%** | ζ Topo cruzou 45% |
| Tendência Semanal | 04/08/22 a 103.989 | 17/11/22 a 108.516 | **+4,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 12/08/22 10:30 a 110.807 | 18/08/22 15:30 a 113.599 | **+2,5%** | limite de 132 velas |
| 15 min · IMA ζ Fundo 90% | 18/08/22 15:45 a 113.696 | 23/08/22 11:30 a 112.277 | **-1,2%** | ζ Topo cruzou 45% |
| Tendência Diário | 12/09/22 a 112.540 | 14/09/22 a 110.522 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 16/09/22 14:30 a 108.738 | 19/09/22 14:00 a 111.354 | **+2,4%** | ζ Topo cruzou 45% |
| Diário · Nadaraya | 19/09/22 a 111.824 | 27/09/22 a 108.489 | **-3,0%** | stop |
| Tendência Diário | 20/09/22 a 111.976 | 26/09/22 a 110.732 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 26/09/22 13:00 a 109.757 | 30/09/22 12:15 a 109.642 | **-0,1%** | ζ Topo cruzou 45% |
| Tendência Diário | 03/10/22 a 110.502 | 14/10/22 a 112.690 | **+2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 03/10/22 a 116.134 | 10/11/22 a 109.775 | **-5,5%** | saída do método (linha rápida cruzou para baixo) |
| 15 min · IMA ζ Fundo 90% | 10/10/22 15:00 a 115.550 | 18/10/22 10:15 a 115.065 | **-0,4%** | ζ Topo cruzou 45% |
| Tendência Diário | 19/10/22 a 115.795 | 25/10/22 a 115.793 | **-0,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 25/10/22 10:15 a 115.089 | 27/10/22 14:00 a 114.539 | **-0,5%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 28/10/22 16:30 a 114.210 | 31/10/22 12:45 a 114.546 | **+0,3%** | ζ Topo cruzou 45% |
| Tendência Diário | 01/11/22 a 116.763 | 08/11/22 a 115.266 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 08/11/22 10:30 a 115.472 | 11/11/22 14:30 a 112.146 | **-2,9%** | ζ Topo cruzou 45% |
| Tendência Diário | 30/11/22 a 112.187 | 06/12/22 a 109.270 | **-2,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 12/12/22 11:45 a 104.279 | 13/12/22 11:15 a 106.225 | **+1,9%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 14/12/22 13:45 a 101.989 | 14/12/22 17:30 a 104.012 | **+2,0%** | ζ Topo cruzou 45% |

</details>

<details><summary><b>2021</b> — 22 operações, soma +97,8%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 20/04/20 a 75.331 | semana de 29/03/21 a 115.253 | **+53,0%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Semanal | 19/10/20 a 99.571 | 02/03/21 a 109.827 | **+10,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 05/11/20 a 98.296 | 18/01/21 a 120.351 | **+22,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 05/11/20 a 100.774 | 28/01/21 a 119.314 | **+18,4%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 03/02/21 a 119.805 | 19/02/21 a 118.515 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/03/21 a 112.928 | 24/03/21 a 113.062 | **+0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/03/21 a 115.416 | 30/04/21 a 119.703 | **+3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 13/04/21 a 118.850 | 30/07/21 a 123.317 | **+3,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/05/21 a 119.734 | 17/06/21 a 128.345 | **+7,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/06/21 a 129.541 | 28/06/21 a 126.697 | **-2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 13/07/21 a 127.782 | 19/07/21 a 125.808 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/08/21 a 120.463 | 02/09/21 a 117.911 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 27/09/21 a 114.330 | 06/10/21 a 109.979 | **-3,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 13/10/21 a 113.456 | 21/10/21 a 108.180 | **-4,7%** | stop |
| Tendência Diário | 11/11/21 a 107.407 | 17/11/21 a 104.113 | **-3,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 16/11/21 12:15 a 104.375 | 19/11/21 12:00 a 103.741 | **-0,6%** | ζ Topo cruzou 45% |
| Tendência Diário | 25/11/21 a 105.041 | 30/11/21 a 101.495 | **-3,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 26/11/21 14:30 a 102.483 | 01/12/21 13:15 a 103.285 | **+0,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 09/12/21 12:30 a 106.482 | 13/12/21 10:45 a 109.493 | **+2,8%** | ζ Topo cruzou 45% |
| Tendência Semanal | 13/12/21 a 108.655 | 29/12/21 a 104.358 | **-4,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| 15 min · IMA ζ Fundo 90% | 14/12/21 13:00 a 107.602 | 16/12/21 10:45 a 108.502 | **+0,8%** | ζ Topo cruzou 45% |
| 15 min · IMA ζ Fundo 90% | 20/12/21 13:30 a 104.676 | 27/12/21 14:30 a 105.521 | **+0,8%** | limite de 132 velas |

</details>

<details><summary><b>2020</b> — 19 operações, soma +67,2%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Tendência Semanal | 02/09/19 a 101.551 | 10/02/20 a 112.825 | **+11,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/11/19 a 107.991 | 09/01/20 a 115.693 | **+7,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 14/01/20 a 117.333 | 16/01/20 a 116.188 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 17/01/20 a 117.106 | 30/01/20 a 114.376 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 28/01/20 a 116.479 | 30/01/20 a 114.376 | **-1,8%** | stop |
| Tendência Diário | 12/02/20 a 115.576 | 21/02/20 a 114.379 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 12/02/20 a 116.674 | 26/02/20 a 112.134 | **-3,9%** | stop |
| Tendência Diário | 26/03/20 a 76.714 | 01/04/20 a 72.385 | **-5,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 07/04/20 a 75.260 | 12/05/20 a 78.994 | **+5,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/05/20 a 79.011 | 15/06/20 a 90.811 | **+14,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 18/05/20 a 81.194 | 11/08/20 a 102.174 | **+25,8%** | limite de 60 candles |
| Tendência Semanal | 25/05/20 a 83.309 | 21/09/20 a 97.758 | **+17,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 17/06/20 a 95.216 | 03/08/20 a 102.642 | **+7,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/08/20 a 103.722 | 12/08/20 a 102.174 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 19/08/20 a 102.247 | 20/08/20 a 100.800 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/08/20 a 102.515 | 04/09/20 a 99.751 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/09/20 a 100.520 | 17/09/20 a 99.663 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/10/20 a 96.414 | 07/10/20 a 95.211 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 09/10/20 a 97.938 | 28/10/20 a 99.414 | **+1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2019</b> — 28 operações, soma +39,2%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 23/07/18 a 79.866 | semana de 10/06/19 a 98.040 | **+22,8%** | saída do método (topo fixo do semáforo nível 3) |
| Diário · Nadaraya | 28/12/18 a 87.887 | 06/03/19 a 94.217 | **+7,2%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 02/01/19 a 88.044 | 07/02/19 a 94.636 | **+7,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 02/01/19 a 88.044 | 06/03/19 a 94.394 | **+7,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 13/02/19 a 96.571 | 21/02/19 a 96.545 | **-0,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/02/19 a 97.231 | 01/03/19 a 95.364 | **-1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 11/03/19 a 95.476 | 25/03/19 a 93.380 | **-2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/03/19 a 98.038 | 21/03/19 a 97.981 | **-0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 01/04/19 a 95.863 | 11/04/19 a 95.670 | **-0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 05/04/19 a 97.108 | 12/04/19 a 94.124 | **-3,1%** | stop |
| Tendência Semanal | 08/04/19 a 97.493 | 17/04/19 a 92.516 | **-5,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 23/04/19 a 95.140 | 07/05/19 a 94.540 | **-0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 29/04/19 a 96.563 | 13/05/19 a 92.750 | **-3,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 08/05/19 a 95.597 | 13/05/19 a 92.750 | **-3,0%** | stop |
| Tendência Diário | 22/05/19 a 94.573 | 26/07/19 a 102.390 | **+8,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 27/05/19 a 94.864 | 02/08/19 a 102.674 | **+8,2%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 07/06/19 a 97.992 | 20/08/19 a 98.200 | **+0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 17/06/19 a 102.013 | semana de 30/09/19 a 102.551 | **+0,5%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 30/07/19 a 103.483 | 31/07/19 a 102.596 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/08/19 a 102.811 | 13/08/19 a 101.621 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 08/08/19 a 104.115 | 15/08/19 a 99.630 | **-4,3%** | stop |
| Tendência Diário | 22/08/19 a 101.240 | 23/08/19 a 100.007 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/08/19 a 100.684 | 25/09/19 a 103.504 | **+2,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 26/09/19 a 104.485 | 02/10/19 a 103.837 | **-0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 11/10/19 a 103.832 | 26/11/19 a 107.059 | **+3,1%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 15/10/19 a 104.381 | 11/11/19 a 107.127 | **+2,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/11/19 a 108.368 | 13/11/19 a 106.232 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/11/19 a 107.497 | 27/11/19 a 106.414 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2018</b> — 23 operações, soma +35,9%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Diário · Nadaraya | 12/12/17 a 73.814 | 13/03/18 a 86.384 | **+17,0%** | limite de 60 candles |
| Tendência Diário | 21/12/17 a 73.492 | 06/02/18 a 81.857 | **+11,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 26/12/17 a 75.227 | 16/04/18 a 83.155 | **+10,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 07/02/18 a 84.162 | 08/02/18 a 82.548 | **-1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/02/18 a 83.782 | 01/03/18 a 85.337 | **+1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/03/18 a 86.165 | 07/03/18 a 85.653 | **-0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/03/18 a 86.389 | 15/03/18 a 85.691 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/04/18 a 84.538 | 16/04/18 a 84.144 | **-0,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 11/04/18 a 85.246 | 16/04/18 a 83.155 | **-2,5%** | stop |
| Diário · Nadaraya | 18/04/18 a 85.776 | 04/05/18 a 82.762 | **-3,5%** | stop |
| Tendência Semanal | 24/04/18 a 86.149 | 07/05/18 a 82.746 | **-4,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 27/04/18 a 86.383 | 03/05/18 a 84.383 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 10/05/18 a 84.447 | 18/05/18 a 83.377 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 16/05/18 a 86.406 | 23/05/18 a 81.391 | **-5,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/06/18 a 72.092 | 09/08/18 a 78.966 | **+9,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 16/07/18 a 76.682 | 13/08/18 a 76.043 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/08/18 a 78.008 | 31/08/18 a 76.372 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 29/08/18 a 78.389 | 04/09/18 a 75.466 | **-3,7%** | stop |
| Tendência Diário | 10/09/18 a 76.533 | 19/10/18 a 83.845 | **+9,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 27/09/18 a 80.002 | 26/12/18 a 84.756 | **+5,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/10/18 a 84.954 | 09/11/18 a 85.620 | **+0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/11/18 a 88.018 | 10/12/18 a 87.907 | **-0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 14/12/18 a 87.842 | 17/12/18 a 87.106 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2017</b> — 18 operações, soma +108,9%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 22/02/16 a 41.593 | semana de 17/04/17 a 63.761 | **+53,3%** | limite de 60 candles |
| Tendência Diário | 27/12/16 a 58.781 | 08/02/17 a 63.933 | **+8,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 03/01/17 a 60.248 | 17/03/17 a 64.203 | **+6,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 09/02/17 a 64.850 | 24/02/17 a 67.279 | **+3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/03/17 a 66.318 | 20/03/17 a 64.152 | **-3,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/03/17 a 64.356 | 06/04/17 a 64.493 | **+0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 04/04/17 a 65.775 | 11/04/17 a 63.762 | **-3,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/04/17 a 64.424 | 19/04/17 a 63.717 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/04/17 a 64.754 | 01/06/17 a 62.673 | **-3,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 25/04/17 a 65.148 | 18/05/17 a 63.219 | **-3,0%** | stop |
| Tendência Semanal | 02/05/17 a 65.436 | 07/11/17 a 73.094 | **+11,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 19/06/17 a 61.087 | semana de 25/12/17 a 76.402 | **+25,1%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 27/06/17 a 62.251 | 07/07/17 a 62.354 | **+0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/07/17 a 63.135 | 27/09/17 a 74.303 | **+17,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/10/17 a 76.763 | 18/10/17 a 76.046 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/10/17 a 76.420 | 27/10/17 a 75.813 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 21/11/17 a 73.632 | 30/11/17 a 72.700 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 13/12/17 a 73.827 | 14/12/17 a 72.569 | **-1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2016</b> — 24 operações, soma +64,9%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 28/09/15 a 47.033 | semana de 04/01/16 a 42.749 | **-9,1%** | stop |
| Tendência Diário | 29/01/16 a 39.100 | 16/03/16 a 46.684 | **+19,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 04/02/16 a 40.822 | 04/05/16 a 52.553 | **+28,7%** | limite de 60 candles |
| Tendência Semanal | 22/02/16 a 42.436 | 23/05/16 a 49.588 | **+16,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/03/16 a 51.268 | 24/03/16 a 49.491 | **-3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/03/16 a 51.149 | 01/04/16 a 49.642 | **-2,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/04/16 a 50.486 | 04/05/16 a 52.253 | **+3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 10/05/16 a 53.071 | 16/05/16 a 51.803 | **-2,4%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 11/05/16 a 53.072 | 17/05/16 a 51.366 | **-3,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/06/16 a 49.906 | 13/06/16 a 49.419 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 06/06/16 a 50.634 | 13/06/16 a 49.419 | **-2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 21/06/16 a 50.782 | 27/06/16 a 49.544 | **-2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 21/06/16 a 50.838 | 14/09/16 a 57.059 | **+12,2%** | limite de 60 candles |
| Tendência Diário | 30/06/16 a 51.229 | 24/08/16 a 57.631 | **+12,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 01/07/16 a 51.673 | 14/11/16 a 58.921 | **+14,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/09/16 a 58.417 | 12/09/16 a 57.961 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/09/16 a 58.575 | 27/09/16 a 57.904 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/09/16 a 58.490 | 30/09/16 a 58.292 | **-0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/10/16 a 59.549 | 03/11/16 a 63.019 | **+5,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/11/16 a 64.193 | 10/11/16 a 61.794 | **-3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/11/16 a 61.072 | 02/12/16 a 59.058 | **-3,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 28/11/16 a 62.550 | 15/12/16 a 58.092 | **-7,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 28/11/16 a 62.855 | 01/12/16 a 60.573 | **-3,6%** | stop |
| Tendência Diário | 07/12/16 a 61.235 | 09/12/16 a 60.499 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2015</b> — 24 operações, soma -7,6%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Tendência Diário | 22/12/14 a 49.658 | 05/01/15 a 48.345 | **-2,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/01/15 a 49.882 | 12/01/15 a 48.501 | **-2,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/01/15 a 49.329 | 27/01/15 a 48.004 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 19/01/15 a 48.775 | semana de 09/03/15 a 48.775 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 04/02/15 a 48.993 | 11/02/15 a 48.508 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 13/02/15 a 49.690 | 05/03/15 a 50.399 | **+1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 18/02/15 a 50.726 | 09/03/15 a 49.779 | **-1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/03/15 a 50.384 | 27/03/15 a 50.528 | **+0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 18/03/15 a 51.526 | 25/05/15 a 54.609 | **+6,0%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 25/03/15 a 52.286 | 25/05/15 a 54.038 | **+3,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 31/03/15 a 51.265 | 14/05/15 a 56.199 | **+9,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/05/15 a 57.288 | 19/05/15 a 55.926 | **-2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/06/15 a 54.254 | 05/06/15 a 53.462 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/06/15 a 54.102 | 15/06/15 a 53.033 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 23/06/15 a 54.352 | 01/07/15 a 52.647 | **-3,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 14/07/15 a 53.164 | 20/07/15 a 52.221 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/09/15 a 46.474 | 21/09/15 a 46.928 | **+1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/10/15 a 45.547 | 14/10/15 a 47.135 | **+3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 02/10/15 a 47.033 | 06/11/15 a 46.919 | **-0,2%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 20/10/15 a 47.536 | 27/10/15 a 47.105 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/11/15 a 48.059 | 09/11/15 a 46.397 | **-3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/11/15 a 47.231 | 13/11/15 a 46.696 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 17/11/15 a 46.905 | 27/11/15 a 46.742 | **-0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 23/11/15 a 48.227 | 30/11/15 a 45.812 | **-5,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2014</b> — 19 operações, soma -0,0%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Tendência Diário | 19/12/13 a 50.869 | 08/01/14 a 50.429 | **-0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/01/14 a 50.230 | 17/01/14 a 49.628 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 07/02/14 a 48.034 | 18/02/14 a 47.540 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/02/14 a 47.781 | 05/03/14 a 47.043 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 19/03/14 a 46.217 | 28/04/14 a 51.019 | **+10,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 31/03/14 a 50.181 | 02/06/14 a 51.239 | **+2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 14/04/14 a 52.112 | semana de 20/10/14 a 52.112 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 02/05/14 a 52.416 | 20/05/14 a 53.267 | **+1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 09/06/14 a 53.175 | 24/06/14 a 54.097 | **+1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 09/06/14 a 53.175 | 29/09/14 a 55.876 | **+5,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/07/14 a 53.892 | 30/07/14 a 57.083 | **+5,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/08/14 a 56.657 | 09/09/14 a 59.158 | **+4,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 16/09/14 a 59.115 | 17/09/14 a 59.108 | **-0,0%** | saída do método (linha rápida cruzou para baixo) |
| Diário · Nadaraya | 13/10/14 a 57.957 | 15/10/14 a 55.312 | **-4,6%** | stop |
| Tendência Diário | 14/10/14 a 58.747 | 16/10/14 a 54.919 | **-6,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/11/14 a 54.629 | 07/11/14 a 52.418 | **-4,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 21/11/14 a 53.403 | 02/12/14 a 52.156 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 24/11/14 a 56.214 | 01/12/14 a 54.592 | **-2,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 01/12/14 a 51.992 | semana de 08/12/14 a 48.722 | **-6,3%** | stop |

</details>

<details><summary><b>2013</b> — 24 operações, soma +0,2%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Diário · Nadaraya | 29/11/12 a 57.853 | 29/01/13 a 60.406 | **+4,4%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 30/11/12 a 57.853 | 28/01/13 a 60.838 | **+5,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 10/12/12 a 58.594 | 06/02/13 a 59.114 | **+0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/02/13 a 57.402 | 04/03/13 a 56.526 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 07/03/13 a 58.150 | 14/03/13 a 57.286 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 07/03/13 a 58.847 | 20/03/13 a 55.951 | **-4,9%** | stop |
| Tendência Diário | 28/03/13 a 56.178 | 02/04/13 a 55.897 | **-0,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 10/04/13 a 56.305 | 12/04/13 a 55.174 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 23/04/13 a 54.301 | 13/05/13 a 54.832 | **+1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 30/04/13 a 55.910 | 31/05/13 a 54.147 | **-3,2%** | stop |
| Tendência Diário | 20/05/13 a 55.489 | 31/05/13 a 54.633 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 20/05/13 a 56.406 | semana de 03/06/13 a 52.392 | **-7,1%** | stop |
| Tendência Diário | 16/07/13 a 46.840 | 05/08/13 a 48.448 | **+3,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 18/07/13 a 47.657 | 07/10/13 a 52.417 | **+10,0%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 29/07/13 a 49.422 | 06/08/13 a 48.140 | **-2,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 09/08/13 a 49.230 | 28/08/13 a 50.018 | **+1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 05/08/13 a 49.875 | semana de 09/12/13 a 49.875 | **+0,0%** | stop no preço de entrada |
| Tendência Semanal | 12/08/13 a 50.001 | 12/11/13 a 51.735 | **+3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/09/13 a 51.976 | 26/09/13 a 53.968 | **+3,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/10/13 a 53.133 | 25/10/13 a 54.443 | **+2,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/10/13 a 55.076 | 30/10/13 a 54.224 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/11/13 a 53.566 | 21/11/13 a 52.831 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 18/11/13 a 53.566 | 26/11/13 a 52.096 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 18/11/13 a 54.307 | 02/12/13 a 51.290 | **-5,6%** | stop |

</details>

<details><summary><b>2012</b> — 15 operações, soma +25,5%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 12/09/11 a 57.210 | semana de 14/05/12 a 57.210 | **+0,0%** | stop no preço de entrada |
| Tendência Semanal | 26/12/11 a 57.792 | 03/04/12 a 64.096 | **+10,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/01/12 a 59.288 | 22/03/12 a 66.704 | **+12,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 19/04/12 a 63.243 | 20/04/12 a 62.478 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/05/12 a 62.502 | 04/05/12 a 61.731 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/06/12 a 54.195 | 22/06/12 a 55.505 | **+2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/07/12 a 54.355 | 11/07/12 a 53.668 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 19/07/12 a 54.588 | 23/07/12 a 54.138 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 27/07/12 a 54.126 | 24/08/12 a 58.145 | **+7,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 30/07/12 a 57.046 | 04/09/12 a 56.719 | **-0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 10/09/12 a 58.328 | 26/09/12 a 60.357 | **+3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 10/09/12 a 58.328 | 22/10/12 a 58.782 | **+0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/10/12 a 59.360 | 22/10/12 a 58.782 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/11/12 a 58.383 | 09/11/12 a 57.420 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 06/11/12 a 59.459 | 09/11/12 a 56.929 | **-4,3%** | stop |

</details>

<details><summary><b>2011</b> — 31 operações, soma -28,8%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 21/06/10 a 64.824 | semana de 24/01/11 a 66.698 | **+2,9%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Diário | 22/12/10 a 68.461 | 20/01/11 a 69.966 | **+2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 29/12/10 a 68.952 | 28/01/11 a 67.727 | **-1,8%** | stop |
| Tendência Semanal | 03/01/11 a 69.527 | 24/01/11 a 69.095 | **-0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/02/11 a 66.743 | 23/02/11 a 66.342 | **-0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 18/02/11 a 68.067 | 21/03/11 a 66.690 | **-2,0%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 24/02/11 a 67.266 | 02/03/11 a 66.242 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/03/11 a 67.284 | 10/03/11 a 67.109 | **-0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 14/03/11 a 66.880 | semana de 11/04/11 a 66.880 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 21/03/11 a 67.384 | 22/03/11 a 66.656 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 22/03/11 a 67.578 | 18/04/11 a 65.663 | **-2,8%** | stop |
| Tendência Diário | 23/03/11 a 67.631 | 29/03/11 a 67.193 | **-0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/03/11 a 67.862 | 11/04/11 a 68.472 | **+0,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 31/03/11 a 68.256 | 18/04/11 a 65.832 | **-3,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/04/11 a 67.077 | 28/04/11 a 65.885 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/05/11 a 63.415 | 02/06/11 a 63.401 | **-0,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/06/11 a 64.218 | 08/06/11 a 62.960 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/06/11 a 62.309 | 07/07/11 a 62.391 | **+0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 04/07/11 a 63.455 | 11/07/11 a 61.366 | **-3,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/07/11 a 60.441 | 26/07/11 a 59.640 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 17/08/11 a 54.968 | 23/08/11 a 52.246 | **-5,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 24/08/11 a 53.787 | 26/08/11 a 52.677 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/08/11 a 55.027 | 06/09/11 a 54.818 | **-0,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/09/11 a 56.676 | 12/09/11 a 55.528 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/09/11 a 56.776 | 21/09/11 a 56.379 | **-0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 20/09/11 a 57.210 | 26/09/11 a 52.706 | **-7,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/10/11 a 53.294 | 18/11/11 a 56.663 | **+6,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 14/10/11 a 55.030 | 24/11/11 a 55.280 | **+0,5%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 18/10/11 a 55.179 | 19/12/11 a 56.087 | **+1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 01/12/11 a 57.592 | 14/12/11 a 56.839 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 21/12/11 a 56.865 | 29/12/11 a 56.447 | **-0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2010</b> — 21 operações, soma +120,6%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 01/12/08 a 35.347 | semana de 25/01/10 a 65.402 | **+85,0%** | limite de 60 candles |
| Tendência Semanal | 20/07/09 a 52.352 | 26/01/10 a 65.445 | **+25,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 22/12/09 a 67.418 | 22/01/10 a 65.925 | **-2,2%** | stop |
| Tendência Diário | 28/12/09 a 67.810 | 15/01/10 a 69.661 | **+2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/02/10 a 67.321 | 05/02/10 a 63.750 | **-5,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/02/10 a 65.170 | 24/02/10 a 65.660 | **+0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 18/02/10 a 67.836 | 26/04/10 a 68.872 | **+1,5%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 22/02/10 a 67.935 | 06/05/10 a 61.142 | **-10,0%** | stop de segurança (−10%) |
| Tendência Diário | 01/03/10 a 66.511 | 22/03/10 a 68.773 | **+3,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 24/03/10 a 69.613 | 25/03/10 a 68.744 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/03/10 a 69.943 | 13/04/10 a 70.505 | **+0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 31/05/10 a 62.262 | 07/06/10 a 61.422 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 09/06/10 a 62.000 | 29/06/10 a 64.216 | **+3,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 21/06/10 a 65.182 | 29/11/10 a 67.728 | **+3,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 07/07/10 a 63.284 | 24/08/10 a 65.156 | **+3,0%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 08/07/10 a 63.313 | 11/08/10 a 66.946 | **+5,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/08/10 a 67.666 | 20/08/10 a 66.824 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 01/09/10 a 67.073 | 22/11/10 a 69.633 | **+3,8%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 02/09/10 a 67.073 | 21/10/10 a 69.628 | **+3,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 27/10/10 a 70.834 | 10/11/10 a 71.651 | **+1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/12/10 a 69.605 | 09/12/10 a 68.046 | **-2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2009</b> — 15 operações, soma +77,9%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Tendência Semanal | 16/12/08 a 39.880 | 25/02/09 a 38.103 | **-4,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 05/01/09 a 40.265 | 13/01/09 a 39.345 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/01/09 a 39.025 | 18/02/09 a 39.817 | **+2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/03/09 a 38.804 | 01/04/09 a 40.351 | **+4,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 23/03/09 a 41.137 | 13/07/09 a 48.456 | **+17,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/04/09 a 42.005 | 14/05/09 a 48.430 | **+15,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 19/05/09 a 51.490 | 16/06/09 a 51.252 | **-0,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 26/06/09 a 51.517 | 06/07/09 a 50.608 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/07/09 a 51.488 | 01/09/09 a 56.170 | **+9,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 16/07/09 a 51.918 | 09/10/09 a 64.071 | **+23,4%** | limite de 60 candles |
| Tendência Diário | 08/09/09 a 56.729 | 02/10/09 a 60.306 | **+6,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 05/10/09 a 61.333 | 26/10/09 a 64.988 | **+6,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 05/11/09 a 64.142 | 13/11/09 a 64.319 | **+0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/11/09 a 65.788 | 27/11/09 a 66.236 | **+0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/11/09 a 67.086 | 17/12/09 a 68.466 | **+2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2008</b> — 23 operações, soma -23,7%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Diário · Nadaraya | 30/11/07 a 63.006 | 04/01/08 a 61.037 | **-3,1%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 26/12/07 a 63.398 | 03/01/08 a 62.659 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 26/12/07 a 63.398 | 07/01/08 a 60.574 | **-4,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 10/01/08 a 62.677 | 14/01/08 a 61.942 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/01/08 a 57.675 | 07/02/08 a 58.742 | **+1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 01/02/08 a 61.080 | 14/03/08 a 61.991 | **+1,5%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 12/02/08 a 60.805 | 03/03/08 a 63.482 | **+4,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 19/02/08 a 63.224 | 16/06/08 a 66.715 | **+5,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 25/02/08 a 63.489 | semana de 18/08/08 a 53.011 | **-16,5%** | stop |
| Tendência Diário | 26/03/08 a 61.616 | 28/03/08 a 60.679 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 01/04/08 a 60.982 | 14/04/08 a 62.459 | **+2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 01/04/08 a 62.775 | 09/06/08 a 69.281 | **+10,4%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 17/04/08 a 64.314 | 03/06/08 a 71.352 | **+10,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/07/08 a 61.679 | 18/07/08 a 59.985 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 31/07/08 a 59.998 | 04/08/08 a 57.492 | **-4,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 21/08/08 a 55.545 | 26/08/08 a 54.468 | **-1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/08/08 a 55.591 | 02/09/08 a 54.933 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/09/08 a 53.168 | 29/09/08 a 47.851 | **-10,0%** | stop de segurança (−10%) |
| Tendência Diário | 21/10/08 a 39.453 | 22/10/08 a 35.508 | **-10,0%** | stop de segurança (−10%) |
| Tendência Diário | 30/10/08 a 35.766 | 13/11/08 a 34.221 | **-4,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 26/11/08 a 35.532 | 03/12/08 a 34.396 | **-3,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/12/08 a 35.476 | 05/12/08 a 35.125 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/12/08 a 35.435 | 23/12/08 a 37.478 | **+5,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2007</b> — 22 operações, soma +167,4%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 17/07/06 a 35.510 | semana de 10/09/07 a 54.671 | **+54,0%** | limite de 60 candles |
| Tendência Semanal | 02/10/06 a 36.570 | 05/03/07 a 42.037 | **+14,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/11/06 a 41.988 | 05/01/07 a 43.623 | **+3,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/01/07 a 43.188 | 16/01/07 a 42.875 | **-0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 19/01/07 a 43.428 | 01/03/07 a 42.252 | **-2,7%** | stop |
| Tendência Diário | 22/01/07 a 43.431 | 30/01/07 a 43.555 | **+0,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 31/01/07 a 44.065 | 08/02/07 a 44.488 | **+1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 09/02/07 a 44.894 | 12/02/07 a 44.180 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 14/02/07 a 45.198 | 01/03/07 a 42.571 | **-5,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 09/03/07 a 43.726 | 14/03/07 a 42.724 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 12/03/07 a 44.173 | 03/08/07 a 52.627 | **+19,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 20/03/07 a 43.714 | 08/06/07 a 51.869 | **+18,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 20/03/07 a 44.351 | 15/06/07 a 54.519 | **+22,9%** | limite de 60 candles |
| Tendência Diário | 14/06/07 a 53.226 | 27/06/07 a 53.842 | **+1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/06/07 a 54.164 | 25/07/07 a 55.165 | **+1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 23/08/07 a 51.749 | 17/10/07 a 61.565 | **+19,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 27/08/07 a 52.998 | 26/11/07 a 59.847 | **+12,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 30/08/07 a 52.858 | 22/11/07 a 60.653 | **+14,7%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 18/10/07 a 63.194 | 22/10/07 a 60.883 | **-3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 24/10/07 a 62.773 | 08/11/07 a 63.223 | **+0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/11/07 a 61.858 | 14/12/07 a 62.466 | **+1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 04/12/07 a 63.701 | 17/12/07 a 62.445 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2006</b> — 23 operações, soma +101,5%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Tendência Semanal | 29/07/05 a 26.142 | 22/05/06 a 37.325 | **+42,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 01/11/05 a 30.900 | 30/01/06 a 38.242 | **+23,8%** | limite de 60 candles |
| Tendência Diário | 21/12/05 a 33.140 | 03/02/06 a 37.237 | **+12,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/02/06 a 37.447 | 07/03/06 a 38.348 | **+2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/03/06 a 37.546 | 22/03/06 a 37.351 | **-0,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 23/03/06 a 37.851 | 27/03/06 a 37.207 | **-1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/03/06 a 37.493 | 11/04/06 a 38.239 | **+2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 13/04/06 a 38.448 | 12/05/06 a 40.777 | **+6,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/05/06 a 38.634 | 31/05/06 a 36.413 | **-5,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/06/06 a 37.750 | 06/06/06 a 36.670 | **-2,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/06/06 a 34.601 | 23/06/06 a 34.226 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 26/06/06 a 34.864 | 28/06/06 a 34.368 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/06/06 a 34.837 | 11/07/06 a 35.850 | **+2,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 29/06/06 a 36.487 | 24/08/06 a 35.797 | **-1,9%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 12/07/06 a 36.581 | 13/07/06 a 36.189 | **-1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 20/07/06 a 36.786 | 10/08/06 a 37.180 | **+1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 03/08/06 a 37.522 | 11/09/06 a 36.495 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/08/06 a 37.423 | 14/08/06 a 36.886 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/08/06 a 37.417 | 22/08/06 a 37.139 | **-0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 01/09/06 a 37.329 | 12/09/06 a 35.649 | **-4,5%** | stop |
| Tendência Diário | 04/09/06 a 37.330 | 08/09/06 a 36.705 | **-1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 27/09/06 a 35.827 | 28/11/06 a 40.722 | **+13,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 28/09/06 a 36.486 | 28/12/06 a 44.474 | **+21,9%** | limite de 60 candles |

</details>

<details><summary><b>2005</b> — 22 operações, soma +46,2%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 14/06/04 a 20.333 | semana de 30/05/05 a 26.366 | **+29,7%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Semanal | 01/11/04 a 23.228 | 10/01/05 a 24.250 | **+4,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 14/12/04 a 25.260 | 04/01/05 a 25.671 | **+1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 14/01/05 a 24.919 | 18/01/05 a 24.515 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 01/02/05 a 24.399 | 10/03/05 a 28.381 | **+16,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 09/02/05 a 25.736 | 29/03/05 a 26.131 | **+1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/03/05 a 28.682 | 14/03/05 a 28.008 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 13/04/05 a 26.324 | 14/04/05 a 26.057 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 20/04/05 a 25.566 | 22/04/05 a 24.954 | **-2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 05/05/05 a 25.560 | 11/05/05 a 24.636 | **-3,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 06/05/05 a 25.589 | 11/05/05 a 24.468 | **-4,4%** | stop |
| Tendência Diário | 30/05/05 a 25.270 | 07/06/05 a 25.217 | **-0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 30/05/05 a 25.270 | 27/06/05 a 24.725 | **-2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/06/05 a 25.789 | 24/06/05 a 24.811 | **-3,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/07/05 a 25.032 | 18/07/05 a 25.222 | **+0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 21/07/05 a 25.795 | 25/07/05 a 25.244 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/07/05 a 25.362 | 19/08/05 a 26.806 | **+5,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 26/08/05 a 27.403 | 06/10/05 a 30.118 | **+9,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/10/05 a 30.377 | 19/10/05 a 29.068 | **-4,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/10/05 a 29.837 | 26/10/05 a 29.396 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 01/11/05 a 30.252 | 14/11/05 a 30.385 | **+0,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 21/11/05 a 31.248 | 20/12/05 a 32.908 | **+5,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2004</b> — 24 operações, soma +176,4%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 18/11/02 a 10.404 | semana de 12/01/04 a 23.155 | **+122,6%** | limite de 60 candles |
| Tendência Semanal | 11/08/03 a 13.513 | 02/02/04 a 21.649 | **+60,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/12/03 a 21.318 | 16/01/04 a 22.878 | **+7,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 20/01/04 a 23.493 | 22/01/04 a 23.213 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 26/01/04 a 23.515 | 30/01/04 a 22.300 | **-5,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/02/04 a 22.216 | 18/02/04 a 21.901 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 11/02/04 a 23.197 | 20/02/04 a 20.598 | **-11,2%** | stop |
| Tendência Diário | 02/03/04 a 22.528 | 11/03/04 a 21.670 | **-3,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 02/03/04 a 22.442 | 11/03/04 a 21.180 | **-5,6%** | stop |
| Tendência Semanal | 08/03/04 a 22.937 | 19/04/04 a 21.483 | **-6,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/03/04 a 22.034 | 23/03/04 a 21.569 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 18/03/04 a 22.370 | 22/04/04 a 20.770 | **-7,2%** | stop |
| Tendência Diário | 29/03/04 a 21.651 | 08/04/04 a 22.443 | **+3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/04/04 a 22.740 | 15/04/04 a 22.165 | **-2,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/05/04 a 18.675 | 22/07/04 a 21.776 | **+16,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 23/06/04 a 20.697 | 13/09/04 a 21.846 | **+5,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/07/04 a 21.813 | 30/08/04 a 22.479 | **+3,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 17/08/04 a 22.061 | 15/09/04 a 22.344 | **+1,3%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 31/08/04 a 22.886 | 02/09/04 a 22.363 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 03/09/04 a 22.768 | 09/09/04 a 22.378 | **-1,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 15/09/04 a 22.348 | 14/10/04 a 23.068 | **+3,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 20/09/04 a 23.190 | 25/10/04 a 22.565 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 01/11/04 a 23.089 | 09/11/04 a 23.072 | **-0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/11/04 a 23.479 | 08/12/04 a 24.945 | **+6,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2003</b> — 15 operações, soma +143,2%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Diário · Nadaraya | 22/10/02 a 9.331 | 21/01/03 a 11.435 | **+22,5%** | limite de 60 candles |
| Tendência Diário | 12/12/02 a 10.652 | 20/01/03 a 11.555 | **+8,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 05/03/03 a 10.281 | 11/03/03 a 10.294 | **+0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 13/03/03 a 10.606 | 25/04/03 a 12.100 | **+14,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 13/03/03 a 10.800 | 01/07/03 a 12.895 | **+19,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/04/03 a 12.480 | 20/05/03 a 12.732 | **+2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/05/03 a 13.077 | 20/06/03 a 13.372 | **+2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/07/03 a 13.292 | 04/07/03 a 13.134 | **-1,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 07/07/03 a 13.292 | 29/07/03 a 13.605 | **+2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 07/07/03 a 13.376 | 04/08/03 a 13.128 | **-1,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 08/08/03 a 13.350 | 25/09/03 a 16.053 | **+20,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 11/08/03 a 13.560 | 03/11/03 a 18.517 | **+36,6%** | limite de 60 candles |
| Tendência Diário | 02/10/03 a 16.609 | 24/10/03 a 17.592 | **+5,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/10/03 a 18.228 | 30/10/03 a 17.945 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 31/10/03 a 18.193 | 16/12/03 a 20.709 | **+13,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2002</b> — 20 operações, soma -2,3%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Semanal · Semáforo N2 | semana de 15/10/01 a 11.332 | semana de 10/06/02 a 11.699 | **+3,2%** | saída do método (topo fixo do semáforo nível 3) |
| Tendência Semanal | 13/11/01 a 12.982 | 29/01/02 a 12.956 | **-0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 19/12/01 a 13.414 | 14/01/02 a 13.511 | **+0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 14/02/02 a 12.962 | 07/03/02 a 13.683 | **+5,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 15/02/02 a 13.300 | 26/03/02 a 13.570 | **+2,0%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 20/02/02 a 13.300 | 25/03/02 a 13.283 | **-0,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/03/02 a 13.962 | 20/03/02 a 14.069 | **+0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/04/02 a 13.445 | 22/04/02 a 13.448 | **+0,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 15/04/02 a 13.772 | 22/04/02 a 13.438 | **-2,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 17/05/02 a 12.691 | 23/05/02 a 12.352 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 24/05/02 a 12.561 | 04/06/02 a 12.637 | **+0,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/06/02 a 12.609 | 12/06/02 a 12.170 | **-3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 12/07/02 a 10.811 | 22/07/02 a 10.545 | **-2,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 02/08/02 a 9.896 | 13/08/02 a 9.687 | **-2,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 08/08/02 a 10.316 | 13/08/02 a 9.452 | **-8,4%** | stop |
| Tendência Diário | 23/08/02 a 9.710 | 04/09/02 a 10.065 | **+3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 16/09/02 a 9.585 | semana de 23/09/02 a 9.017 | **-5,9%** | stop |
| Tendência Diário | 04/10/02 a 9.170 | 08/10/02 a 8.841 | **-3,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/10/02 a 8.920 | 13/11/02 a 9.647 | **+8,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/11/02 a 9.910 | 10/12/02 a 10.339 | **+4,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2001</b> — 24 operações, soma +12,0%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Diário · Nadaraya | 07/12/00 a 14.460 | 12/02/01 a 16.917 | **+17,0%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 11/12/00 a 15.062 | 19/02/01 a 16.100 | **+6,9%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 27/12/00 a 14.851 | 02/02/01 a 16.977 | **+14,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 25/12/00 a 15.259 | semana de 12/03/01 a 15.259 | **+0,0%** | stop no preço de entrada |
| Tendência Diário | 02/03/01 a 16.439 | 07/03/01 a 16.279 | **-1,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 05/03/01 a 16.723 | 15/03/01 a 15.051 | **-10,0%** | stop de segurança (−10%) |
| Tendência Diário | 08/03/01 a 16.430 | 09/03/01 a 16.096 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/04/01 a 14.482 | 17/04/01 a 14.385 | **-0,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 26/04/01 a 14.757 | 28/05/01 a 14.302 | **-3,1%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 27/04/01 a 14.770 | 09/05/01 a 14.656 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 17/05/01 a 14.738 | 24/05/01 a 14.627 | **-0,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 21/05/01 a 15.095 | 28/05/01 a 14.179 | **-6,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 31/05/01 a 14.650 | 25/06/01 a 14.540 | **-0,8%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Diário | 01/06/01 a 14.724 | 18/06/01 a 14.964 | **+1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Semanal · Semáforo N2 | semana de 28/05/01 a 14.792 | semana de 13/08/01 a 13.325 | **-9,9%** | stop |
| Tendência Semanal | 04/06/01 a 14.798 | 28/06/01 a 14.245 | **-3,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 22/06/01 a 14.870 | 25/06/01 a 14.677 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/07/01 a 14.087 | 19/07/01 a 13.778 | **-2,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 23/07/01 a 14.108 | 25/07/01 a 13.725 | **-2,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 26/07/01 a 13.963 | 30/07/01 a 13.736 | **-1,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/08/01 a 13.902 | 15/08/01 a 13.716 | **-1,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/10/01 a 10.462 | 30/10/01 a 11.331 | **+8,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 01/11/01 a 11.365 | 29/11/01 a 12.913 | **+13,6%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/12/01 a 13.374 | 14/12/01 a 13.129 | **-1,8%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

<details><summary><b>2000</b> — 14 operações, soma +10,1%</summary>

| Regra | Entrada | Saída | Resultado | Motivo |
|---|---|---|---|---|
| Tendência Diário | 10/04/00 a 17.519 | 11/04/00 a 16.782 | **-4,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 28/04/00 a 15.517 | 04/05/00 a 14.980 | **-3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 16/05/00 a 15.074 | 18/05/00 a 14.856 | **-1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 29/05/00 a 14.549 | 12/07/00 a 16.827 | **+15,7%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Diário · Nadaraya | 30/05/00 a 15.249 | 31/07/00 a 16.455 | **+7,9%** | saída do método (linha rápida cruzou para baixo) |
| Tendência Semanal | 05/06/00 a 16.261 | 01/08/00 a 16.448 | **+1,1%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 18/07/00 a 17.395 | 26/07/00 a 17.046 | **-2,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 04/08/00 a 16.761 | 10/08/00 a 16.511 | **-1,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Semanal | 07/08/00 a 16.907 | 18/09/00 a 16.515 | **-2,3%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 11/08/00 a 17.023 | 21/08/00 a 17.258 | **+1,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 25/08/00 a 17.455 | 11/09/00 a 17.428 | **-0,2%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/10/00 a 16.398 | 09/10/00 a 15.817 | **-3,5%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 30/10/00 a 14.707 | 09/11/00 a 14.650 | **-0,4%** | rompeu a mínima do candle que fechou abaixo da MME9 |
| Tendência Diário | 06/12/00 a 14.188 | 21/12/00 a 14.618 | **+3,0%** | rompeu a mínima do candle que fechou abaixo da MME9 |

</details>

[← Operações](operacoes/) · [Últimas operações](operacoes/ultimas-operacoes)

> [!quote]- Aviso
> Conteúdo educacional. Não constitui recomendação de investimento.