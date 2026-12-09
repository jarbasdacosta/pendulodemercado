---
title: "🌍 Mercados"
date: 2026-12-09
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-08
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-09 · **Ibovespa (fechamento oficial)**: 2026-12-08 · **Dólar (PTAX)**: 2026-12-08 · **Curva de juros**: 2026-12-08 · **O lado (painel de vantagem)**: 2026-12-08
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1023 pregões (2022-11-01 a 2026-12-08), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | risco saindo · Ibovespa -0.68%, dólar +1.80%, juro +10 p.b. | FORA | 221 casos · subiu em 54,8% (± 3,4 p.p.) · p=0,158 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | abaixo da média de 21 dias · média de 21 abaixo da de 63 | FORA | 219 casos · subiu em 50,7% (± 3,4 p.p.) · p=0,839 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.097% no dia seguin | FORA | 126 casos · subiu em 46,8% (± 4,5 p.p.) · p=0,476 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje +10 p.b. | FORA | 126 casos · subiu em 43,7% (± 4,5 p.p.) · p=0,154 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 0.68% contra 0.83% típicos de 21 dias — dentro do normal | NÃO DÁ LADO · DIMENSIONA | razão 0.81 contra a mediana de 21 dias | nada a ajustar por volatilidade |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-08: **167.726** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 167.726 pts | -0,68% | -5,96% | 4,10% | 4,33% |
| Dólar (PTAX) 🟢 | R$ 5,7726 | 1,80% | 4,01% | 4,91% | 6,88% |
| DI 2030 🟢 | 14,260% | 10 p.b. | 46 p.b. | 108 p.b. | 124 p.b. |
| Dólar futuro (WDOF27) | 5.735,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-08); dólar pela PTAX do Banco Central em 2026-12-08, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-08

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,78% | 13,95% | 14,17% | 14,40% | 14,52% | **74 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 74 p.b. — 97 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟢 **risco saindo** em 2026-12-08
>
> Ibovespa -0,68% · dólar +1,80% · juro +10 p.b.
>
> Nos últimos 21 pregões, **10 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.349** | 73 | -0.428 | -0.147 ⚠️ |
| Ibovespa × juro | **-0.65** | 33 | -0.718 | -0.555 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (29 pregões): Ibovespa × dólar **-0.337** · Ibovespa × juro **-0.668**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.802,10 US$/oz | 0,13% | 3,72% | -12,42% | -12,16% |
| Cobre 🟢 | 5,62 US$/lb | 2,09% | 2,85% | -0,22% | 6,32% |
| Petróleo Brent 🔴 | 88,20 US$/bbl | -2,81% | -7,80% | 44,95% | 44,31% |
| Dollar Index 🟢 | 104,79 pontos | 0,05% | 0,38% | 6,62% | 6,49% |
| Juro EUA 10 anos ⚪ | 5,00 % a.a. | 0 p.b. | 8 p.b. | 84 p.b. | 81 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Paládio 🟢 | 940,00 US$/oz | 1,74% | 7,33% | -42,30% | -37,92% |
| Prata 🟢 | 45,37 US$/oz | 0,98% | 5,70% | -35,32% | -26,07% |
| Platina 🟢 | 1.340,40 US$/oz | 0,83% | 3,10% | -34,12% | -23,72% |
| Ouro 🟢 | 3.802,10 US$/oz | 0,13% | 3,72% | -12,42% | -12,16% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aço laminado 🟢 | 1.460,00 US$/t | 3,33% | 4,06% | 56,15% | 60,97% |
| Alumínio 🔴 | 2.787,25 US$/t | -2,45% | -1,40% | -4,09% | -0,03% |
| Cobre 🟢 | 5,62 US$/lb | 2,09% | 2,85% | -0,22% | 6,32% |
| Minério de ferro 🔴 | 90,91 US$/t | -0,19% | 0,22% | -15,14% | -14,28% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 88,20 US$/bbl | -2,81% | -7,80% | 44,95% | 44,31% |
| Óleo de aquecimento 🔴 | 3,34 US$/gal | -1,81% | -8,31% | 57,64% | 52,09% |
| Gás natural 🔴 | 3,55 US$/MMBtu | -1,52% | 5,00% | -3,64% | -13,64% |
| Petróleo WTI 🔴 | 82,18 US$/bbl | -0,13% | -0,27% | 43,12% | 43,07% |
| Gasolina 🔴 | 2,49 US$/gal | -0,04% | 2,15% | 45,81% | 41,92% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Trigo 🟢 | 573,00 ¢/bu | 3,57% | 2,23% | 13,02% | 7,20% |
| Milho 🟢 | 452,25 ¢/bu | 3,49% | 2,67% | 2,73% | 4,81% |
| Farelo de soja 🔴 | 352,80 US$/t | -1,37% | -3,24% | 19,80% | 17,37% |
| Soja 🟢 | 1.269,25 ¢/bu | 0,38% | 0,65% | 23,17% | 17,88% |
| Aveia 🔴 | 367,50 ¢/bu | -0,34% | 3,89% | 21,49% | 31,60% |
| Óleo de soja 🟢 | 58,03 ¢/lb | 0,24% | -0,72% | 20,72% | 16,69% |
| Arroz 🔴 | 18,68 US$/cwt | -0,11% | 0,67% | 94,74% | 89,50% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Algodão 🟢 | 90,29 ¢/lb | 2,94% | 10,16% | 40,49% | 41,45% |
| Cacau 🟢 | 5.416,00 US$/t | 0,54% | 6,74% | -10,70% | -13,01% |
| Café arábica 🟢 | 274,90 ¢/lb | 0,46% | 0,81% | -21,18% | -30,79% |
| Açúcar 🟢 | 17,66 ¢/lb | 0,46% | -5,46% | 17,65% | 16,95% |
| Suco de laranja 🔴 | 129,80 ¢/lb | -0,15% | 6,09% | -36,74% | -20,44% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Boi gordo (EUA) 🔴 | 217,32 ¢/lb | -0,84% | -2,76% | -6,33% | -5,43% |
| Suíno (EUA) 🔴 | 53,92 ¢/lb | -0,69% | 2,28% | -36,63% | -35,28% |
| Bezerro (EUA) 🔴 | 324,83 ¢/lb | -0,56% | -0,99% | -7,26% | -4,21% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **08/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **09/12/2026 03:17** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| BDRX 🟢 | 28.073 | 1,22% | 0,67% | 27.887 | 28.385 |
| IBEE 🟢 | 4.788 | 0,42% | 0,48% | 4.706 | 4.803 |
| IMATBASICOS 🟢 | 6.025 | 0,05% | 0,05% | 5.996 | 6.091 |
| INDX 🟢 | 30.622 | 0,03% | 0,04% | 30.358 | 30.701 |
| IFINANCEIRO 🔴 | 16.774 | -0,20% | -0,19% | 16.560 | 16.846 |
| IFIL 🔴 | 1.575 | -0,38% | -0,38% | 1.567 | 1.581 |
| IFIX 🔴 | 3.569 | -0,42% | -0,42% | 3.554 | 3.584 |
| IBOV SD TR 🔴 | 1.876 | -0,53% | -0,48% | 1.859 | 1.885 |
| IBLV 🔴 | 1.311 | -0,53% | -0,53% | 1.301 | 1.318 |
| MIDLARGE CAP 🔴 | 3.476 | -0,57% | -0,57% | 3.450 | 3.496 |
| IGNM 🔴 | 4.417 | -0,59% | -0,59% | 4.373 | 4.443 |
| IBEW 🔴 | 1.417 | -0,63% | -0,63% | 1.405 | 1.426 |
| IBRX50 🔴 | 28.371 | -0,66% | -0,64% | 28.150 | 28.553 |
| I DIVIDENDOS 🔴 | 11.697 | -0,67% | -0,65% | 11.594 | 11.773 |
| IBOVESPA 🔴 | 167.726 | -0,68% | -0,65% | 166.411 | 168.823 |
| IGC 🔴 | 25.909 | -0,68% | -0,67% | 25.691 | 26.085 |
| IBRX100 🔴 | 70.597 | -0,69% | -0,68% | 70.056 | 71.081 |
| IBRASIL 🔴 | 6.558 | -0,70% | -0,70% | 6.508 | 6.604 |
| ITAG 🔴 | 36.093 | -0,70% | -0,70% | 35.810 | 36.347 |
| IGC TRADE 🔴 | 7.440 | -0,73% | -0,72% | 7.383 | 7.494 |
| IBEP 🔴 | 1.658 | -0,78% | -0,78% | 1.647 | 1.671 |
| ICO2 🔴 | 3.001 | -0,92% | -0,92% | 2.966 | 3.029 |
| IDIVERSA B3 🔴 | 1.426 | -0,97% | -0,97% | 1.411 | 1.440 |
| IEE 🔴 | 124.270 | -1,15% | -1,13% | 122.588 | 125.696 |
| IVBX2 🔴 | 17.828 | -1,33% | -1,33% | 17.666 | 18.068 |
| ISE 🔴 | 4.062 | -1,34% | -1,34% | 4.019 | 4.117 |
| UTILITIES 🔴 | 18.048 | -1,47% | -1,46% | 17.811 | 18.316 |
| GPTW 🔴 | 1.254 | -1,57% | -1,57% | 1.244 | 1.274 |
| AGFS 🔴 | 1.374 | -1,72% | -1,72% | 1.363 | 1.398 |
| SMALL CAP 🔴 | 2.042 | -1,78% | -1,78% | 2.023 | 2.079 |
| ICONSUMO 🔴 | 2.688 | -1,86% | -1,86% | 2.666 | 2.739 |
| IBHB 🔴 | 1.665 | -2,23% | -2,17% | 1.642 | 1.702 |
| IMOBILIARIO 🔴 | 1.138 | -2,23% | -2,23% | 1.123 | 1.164 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (07/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 08/12**. Oscilação do dia, aluguel, termo e opções: **BDI de 08/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
>
> Entram no ranking os 449 papéis com volume mediano acima de R$ 1.000.000 por dia (ação 201 · ETF/FII 162 · BDR 70 · unit 8 · outro 8).

> [!warning] 2 papéis líquidos ficaram de fora dos rankings de período
>
> **AZUL53**, **M1RN34** tiveram desdobramento ou grupamento que a nossa série ainda não absorveu. A variação deles no período seria inventada, não medida.
>
> A barreira poupou 45 suspeitas que caíram no pregão de 26/10 — queda de 50% num dia de circuit breaker é indistinguível de um desdobramento 1:2 para quem só olha a razão — e 96 em que o preço voltou depois, o que desdobramento não faz.

### Maiores altas e baixas · ações e units

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 07/12 · 185 papéis | **PCAR3** +15,1% · **AZUL3** +9,3% · **BBAS3** +7,4% | **AZEV3** -11,8% · **SIMH3** -8,7% · **HBSA3** -8,6% |
| mês | 08/11 · 185 papéis | **PCAR3** +68,8% · **HAPV3** +60,4% · **MGLU3** +56,0% | **ONCO3** -52,0% · **BRKM5** -42,8% · **PMAM3** -42,3% |
| ano ⚠️ | 01/01 · 179 papéis | **TASA4** +104,3% · **JSLG3** +101,6% · **AZEV3** +83,2% | **AZEV4** -85,7% · **ONCO3** -82,7% · **BHIA3** -80,0% |
| 360 dias ⚠️ | 13/12/2025 · 177 papéis | **TASA4** +96,7% · **AZEV3** +83,2% · **CBAV3** +81,4% | **AZEV4** -87,0% · **BHIA3** -79,8% · **ONCO3** -77,4% |

### BDRs — separados de propósito

A variação de um BDR é a empresa lá fora multiplicada pelo dólar. É informação boa e responde outra pergunta: misturá-la com ação brasileira faria o ranking da B3 falar sobre Nasdaq.

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 07/12 · 69 papéis | **F1TN34** +11,5% · **D1DG34** +8,7% · **O1KT34** +8,4% | **STOC34** -3,1% · **A1MD34** -2,7% · **XPBR31** -2,4% |
| mês | 08/11 · 68 papéis | **F1TN34** +62,6% · **P2AN34** +55,9% · **Z2SC34** +49,3% | **M2ST34** -48,1% · **IBIT39** -35,2% · **NVDC34** -27,9% |
| ano ⚠️ | 01/01 · 64 papéis | **D1EL34** +173,4% · **P2AN34** +166,5% · **O1KT34** +163,6% | **M2ST34** -57,6% · **C2OI34** -55,4% · **STOC34** -50,0% |
| 360 dias ⚠️ | 13/12/2025 · 64 papéis | **MUTC34** +191,9% · **D1EL34** +171,5% · **P2AN34** +163,4% | **M2ST34** -61,4% · **C2OI34** -60,7% · **STOC34** -50,5% |

### ETFs e FIIs

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 07/12 · 138 papéis | **SOLH11** +3,4% · **IFRI11** +2,4% · **BINC11** +2,0% | **HIGH11** -3,7% · **RECR11** -3,3% · **BTCI11** -2,6% |
| mês | 08/11 · 136 papéis | **HIGH11** +8,1% · **DOLA11** +4,2% · **DOLX11** +4,1% | **XBCI11** -50,7% · **COIN11** -35,2% · **QBTC11** -35,1% |
| ano ⚠️ | 01/01 · 128 papéis | **CHIP11** +20,8% · **SPBZ11** +14,8% · **VXXV11** +14,6% | **TGAR11** -67,9% · **COIN11** -56,0% · **ETHE11** -49,6% |
| 360 dias ⚠️ | 13/12/2025 · 125 papéis | **CHIP11** +25,4% · **VXXV11** +20,8% · **UTEC11** +16,7% | **TGAR11** -65,8% · **COIN11** -57,5% · **SOLH11** -52,0% |

<small>⚠️ marca a janela que atravessa 26/10, o pregão do circuit breaker: dos dois lados dessa data o mercado não é o mesmo, e a variação acumulada mistura os dois.</small>

### Para onde foi o dinheiro no dia

| por volume financeiro | por número de negócios |
|---|---|
| **BOVA11** <small>ETF/FII</small> R$ 1.636.192.877 | **MXRF11** <small>ETF/FII</small> 62.220 negócios |
| **PETR4** <small>ação</small> R$ 1.335.356.017 | **BBAS3** <small>ação</small> 61.228 negócios |
| **VALE3** <small>ação</small> R$ 1.150.967.195 | **BOVA11** <small>ETF/FII</small> 53.207 negócios |
| **BBAS3** <small>ação</small> R$ 996.622.487 | **PETR4** <small>ação</small> 52.339 negócios |
| **BPAC11** <small>unit</small> R$ 825.810.493 | **BPAC11** <small>unit</small> 44.557 negócios |
| **EMBJ3** <small>ação</small> R$ 571.337.994 | **VALE3** <small>ação</small> 41.842 negócios |

<small>Aqui entra toda classe de ativo. Dinheiro negociado em BDR é fluxo real da B3: escondê-lo seria mentir sobre para onde o dinheiro foi, ainda que o papel acompanhe uma empresa de fora.</small>

### Aluguel: o custo de ficar vendido

| papel | posição em aberto | taxa do tomador | de quando |
|---|---|---|---|
| **BOVA11** | R$ 23.248.347.063 | 0,38% a.a. <small>51 ctr</small> | hoje |
| **PETR4** | R$ 12.907.960.981 | 1,49% a.a. <small>170 ctr</small> | hoje |
| **VALE3** | R$ 9.509.281.936 | 0,04% a.a. <small>712 ctr</small> | 04/12 |
| **ITUB4** | R$ 7.850.264.371 | 0,06% a.a. <small>24 ctr</small> | hoje |
| **BBAS3** | R$ 6.914.238.799 | 0,43% a.a. <small>836 ctr</small> | hoje |
| **PETR3** | R$ 5.702.156.987 | 4,13% a.a. <small>969 ctr</small> | hoje |
| **BOVV11** | R$ 5.592.619.367 | 0,15% a.a. <small>28 ctr</small> | hoje |
| **BBSE3** | R$ 5.131.882.765 | 0,20% a.a. <small>629 ctr</small> | 04/12 |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 44,20% a.a. | R$ 1.767.924 | caindo · 48,2% → 44,2% desde 23/11 |
| **CMIN3** | 40,16% a.a. | R$ 8.961.276 | caindo · 48,0% → 40,2% desde 23/11 |
| **INTB3** | 25,04% a.a. | R$ 18.499.476 | caindo · 30,4% → 25,0% desde 23/11 |
| **CSMG3** | 21,93% a.a. | R$ 103.870.949 | subindo · 1,3% → 21,9% desde 23/11 |
| **BRKM5** | 17,44% a.a. | R$ 5.454.156 | caindo · 23,8% → 17,4% desde 23/11 |
| **NATU3** | 17,05% a.a. | R$ 23.757.514 | subindo · 2,4% → 17,1% desde 23/11 |
| **YDUQ3** | 15,69% a.a. | R$ 7.140.182 | caindo · 20,1% → 15,7% desde 23/11 |
| **KEPL3** | 14,50% a.a. | R$ 1.099.427 | subindo · 0,1% → 14,5% desde 23/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **ASAI3** <small>ação</small> | ASSAI | 1 | 90d | 770.000 |
| **ITUB4** <small>ação</small> | ITAUUNIBANCO | 5 | 63d | 655.200 |
| **MOVI3** <small>ação</small> | MOVIDA | 4 | 152d | 436.700 |
| **VVEO3** <small>ação</small> | VIVEO | 1 | 120d | 304.300 |
| **CSAN3** <small>ação</small> | COSAN | 2 | 33d | 210.000 |
| **PGMN3** <small>ação</small> | PAGUE MENOS | 1 | 183d | 200.000 |
| **GRND3** <small>ação</small> | GRENDENE | 1 | 30d | 177.100 |
| **UTEC11** <small>ETF/FII</small> | XPETFUSTECH | 3 | 312d | 114.504 |

<small>76 papéis em 142 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-08.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.748,385 | 17 | 3.326.625 |
| longo | `WDOG27` | 5.782,121 | 37 | 5.985 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,587%** para atravessar esse pedaço — **+0,0293% por dia útil**, ou **+7,65% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,68% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,60% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +5,16% · `DDIF28` +5,29% · `DDIJ28` +5,55%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **0,3 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

Repare no vencimento mais curto do cupom cambial, o `DDIF27`: **-6,63% ao ano**, negativo. Juro negativo em dólar não existe. Ele fica assim porque é calculado contra a PTAX da véspera e carrega a defasagem dela.

A série inteira mostra a distorção se diluindo conforme o prazo cresce: **-6,6% → -0,4% → +1,7% → +2,8% → +3,5%**, até estabilizar nos vértices de um ano em diante. É o mesmo artefato explicado abaixo, impresso pela própria bolsa — e é a razão de este bloco medir o carrego entre dois vencimentos de dólar em vez de comparar futuro com PTAX.

### Por que a diferença entre o futuro e a PTAX engana

| ajuste do `WDOF27` contra a PTAX | **-0,419%** |
|---|---|
| carrego de verdade, nos 17 dias úteis que faltam para o vencimento | +0,499% |
| **sobra, que não é carrego** | **-0,918%** |

A sobra não é o mercado apostando em alta do dólar. A PTAX é fixada por volta das 13h; o ajuste do futuro sai no fechamento. São cinco horas de pregão entre uma medida e outra, e tudo que o dólar andou nesse intervalo aparece como se fosse prêmio.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0293% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Aço laminado** | 3,33% | z 4,0 | internacional |
| **Milho** | 3,49% | z 2,5 | internacional |
| **PPLT (Platina)** | volume 0,48× a mediana | abaixo do normal | fluxo de ETF |
| **CPER (Cobre)** | volume 0,32× a mediana | abaixo do normal | fluxo de ETF |
| **DBB (Metais industriais)** | volume 2,38× a mediana | acima do normal | fluxo de ETF |
| **USO (Petróleo WTI)** | volume 0,41× a mediana | abaixo do normal | fluxo de ETF |
| **SOYB (Soja)** | volume 2,08× a mediana | acima do normal | fluxo de ETF |
| **Dólar (PTAX)** | 1,80% | z 2.82 (mediana/MAD) | Brasil |
| **CSMG3 · aluguel** | 1,3% → 21,9% a.a. | 16,4× em 12 pregões | custo de ficar vendido |
| **NATU3 · aluguel** | 2,4% → 17,1% a.a. | 7,2× em 12 pregões | custo de ficar vendido |
| **KEPL3 · aluguel** | 0,1% → 14,5% a.a. | 181,2× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 09/12 às 08:42 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 09/12 às 08:42 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 09/12 às 08:42 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 09/12 às 08:42 |
| Índices da B3 | B3 · acervo diário de índices | 09/12/2026 03:17 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 09/12 às 08:42 |
| O lado | medido sobre o painel do próprio site | 09/12 às 08:42 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

