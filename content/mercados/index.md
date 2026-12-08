---
title: "🌍 Mercados"
date: 2026-12-08
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-07
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-08 · **Ibovespa (fechamento oficial)**: 2026-12-07 · **Dólar (PTAX)**: 2026-12-08 · **Curva de juros**: 2026-12-07 · **O lado (painel de vantagem)**: 2026-12-07
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1022 pregões (2022-11-01 a 2026-12-07), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | bolsa cai com dólar em queda e juro em alta · Ibovespa -0.83%, dólar -0.40%, juro +0 p.b. | FORA | 112 casos · subiu em 47,3% (± 4,7 p.p.) · p=0,571 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | abaixo da média de 21 dias · média de 21 abaixo da de 63 | FORA | 219 casos · subiu em 50,7% (± 3,4 p.p.) · p=0,839 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.097% no dia seguin | FORA | 126 casos · subiu em 46,8% (± 4,5 p.p.) · p=0,476 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje +0 p.b. | FORA | 126 casos · subiu em 42,9% (± 4,5 p.p.) · p=0,109 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 0.83% contra 0.95% típicos de 21 dias — dentro do normal | NÃO DÁ LADO · DIMENSIONA | razão 0.88 contra a mediana de 21 dias | nada a ajustar por volatilidade |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-07: **168.866** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 168.867 pts | -0,83% | -5,32% | 4,80% | 6,08% |
| Dólar (PTAX) 🟢 | R$ 5,7726 | 1,80% | 4,01% | 4,91% | 6,88% |
| DI 2030 🟢 | 14,165% | 0 p.b. | 36 p.b. | 98 p.b. | 102 p.b. |
| Dólar futuro (WDOF27) | 5.710,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-07); dólar pela PTAX do Banco Central em 2026-12-08, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-07

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,80% | 13,84% | 14,02% | 14,27% | 14,43% | **63 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 63 p.b. — 86 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟡 **bolsa cai com dólar em queda e juro em alta** em 2026-12-07
>
> Ibovespa -0,83% · dólar -0,40% · juro +0 p.b.
>
> Nos últimos 21 pregões, **9 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.306** | 81 | -0.398 | -0.098 ⚠️ |
| Ibovespa × juro | **-0.642** | 34 | -0.705 | -0.53 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (28 pregões): Ibovespa × dólar **-0.332** · Ibovespa × juro **-0.667**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🔴 | 3.782,30 US$/oz | -0,07% | 3,18% | -12,87% | -12,61% |
| Cobre 🟢 | 5,58 US$/lb | 2,03% | 2,16% | -0,89% | 5,61% |
| Petróleo Brent 🟢 | 90,71 US$/bbl | 0,91% | -5,17% | 49,07% | 48,41% |
| Dollar Index 🟢 | 104,73 pontos | 0,09% | 0,33% | 6,57% | 6,44% |
| Juro EUA 10 anos ⚪ | 5,00 % a.a. | 0 p.b. | 8 p.b. | 84 p.b. | 81 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Prata 🟢 | 45,21 US$/oz | 1,29% | 5,34% | -35,54% | -26,32% |
| Platina 🔴 | 1.329,60 US$/oz | -1,14% | 2,27% | -34,65% | -24,33% |
| Paládio 🔴 | 936,50 US$/oz | -0,44% | 6,93% | -42,52% | -38,15% |
| Ouro 🔴 | 3.782,30 US$/oz | -0,07% | 3,18% | -12,87% | -12,61% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aço laminado 🟢 | 1.460,00 US$/t | 3,03% | 4,06% | 56,15% | 60,97% |
| Cobre 🟢 | 5,58 US$/lb | 2,03% | 2,16% | -0,89% | 5,61% |
| Alumínio 🔴 | 2.797,50 US$/t | -1,74% | -1,03% | -3,74% | 0,34% |
| Minério de ferro 🔴 | 91,08 US$/t | -1,21% | 0,41% | -14,98% | -14,12% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Gás natural 🟢 | 3,60 US$/MMBtu | 3,48% | 6,36% | -2,39% | -12,52% |
| Gasolina 🟢 | 2,49 US$/gal | 2,13% | 2,31% | 46,03% | 42,14% |
| Óleo de aquecimento 🟢 | 3,40 US$/gal | 0,99% | -6,76% | 60,29% | 54,65% |
| Petróleo Brent 🟢 | 90,71 US$/bbl | 0,91% | -5,17% | 49,07% | 48,41% |
| Petróleo WTI 🟢 | 82,29 US$/bbl | 0,86% | -0,13% | 43,31% | 43,26% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Trigo 🟢 | 580,75 ¢/bu | 5,07% | 3,61% | 14,55% | 8,65% |
| Aveia 🟢 | 384,50 ¢/bu | 4,34% | 8,69% | 27,11% | 37,69% |
| Milho 🟢 | 453,50 ¢/bu | 2,31% | 2,95% | 3,01% | 5,10% |
| Farelo de soja 🔴 | 352,40 US$/t | -2,06% | -3,35% | 19,66% | 17,23% |
| Óleo de soja 🟢 | 57,93 ¢/lb | 1,06% | -0,89% | 20,51% | 16,49% |
| Soja 🟢 | 1.264,50 ¢/bu | 0,78% | 0,28% | 22,71% | 17,44% |
| Arroz 🔴 | 18,67 US$/cwt | -0,21% | 0,57% | 94,53% | 89,30% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Café arábica 🔴 | 269,95 ¢/lb | -1,15% | -1,01% | -22,59% | -32,04% |
| Algodão 🟢 | 88,47 ¢/lb | 0,84% | 7,94% | 37,65% | 38,60% |
| Suco de laranja 🔴 | 129,35 ¢/lb | -0,50% | 5,72% | -36,96% | -20,72% |
| Cacau 🟢 | 5.415,00 US$/t | 0,46% | 6,72% | -10,72% | -13,03% |
| Açúcar 🔴 | 17,60 ¢/lb | -0,11% | -5,78% | 17,26% | 16,56% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suíno (EUA) 🟢 | 58,28 ¢/lb | 7,32% | 10,53% | -31,52% | -30,06% |
| Bezerro (EUA) 🔴 | 324,98 ¢/lb | -0,51% | -0,94% | -7,22% | -4,17% |
| Boi gordo (EUA) 🟢 | 219,77 ¢/lb | 0,27% | -1,67% | -5,27% | -4,36% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **07/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **08/12/2026 03:18** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IMOBILIARIO 🔴 | 1.164 | -0,17% | -0,09% | 1.153 | 1.205 |
| IFIX 🔴 | 3.584 | -0,19% | -0,22% | 3.576 | 3.603 |
| IFIL 🔴 | 1.581 | -0,25% | -0,25% | 1.578 | 1.590 |
| ICO2 🔴 | 3.029 | -0,53% | -0,53% | 3.013 | 3.109 |
| IBLV 🔴 | 1.318 | -0,60% | -0,60% | 1.315 | 1.339 |
| IMATBASICOS 🔴 | 6.022 | -0,63% | -0,63% | 5.980 | 6.092 |
| IVBX2 🔴 | 18.069 | -0,70% | -0,68% | 17.989 | 18.549 |
| IBOV SD TR 🔴 | 1.886 | -0,74% | -0,74% | 1.883 | 1.926 |
| INDX 🔴 | 30.613 | -0,76% | -0,76% | 30.453 | 30.977 |
| MIDLARGE CAP 🔴 | 3.496 | -0,77% | -0,82% | 3.487 | 3.559 |
| IGNM 🔴 | 4.443 | -0,78% | -0,78% | 4.423 | 4.541 |
| ISE 🔴 | 4.117 | -0,80% | -0,80% | 4.097 | 4.231 |
| ICONSUMO 🔴 | 2.739 | -0,80% | -0,80% | 2.722 | 2.829 |
| IGC 🔴 | 26.086 | -0,80% | -0,80% | 26.002 | 26.633 |
| IBEE 🔴 | 4.768 | -0,81% | -0,81% | 4.768 | 4.881 |
| IBRX50 🔴 | 28.560 | -0,82% | -0,85% | 28.480 | 29.122 |
| IEE 🔴 | 125.713 | -0,82% | -0,82% | 125.101 | 129.090 |
| IBRX100 🔴 | 71.084 | -0,82% | -0,82% | 70.882 | 72.502 |
| IBRASIL 🔴 | 6.604 | -0,83% | -0,83% | 6.585 | 6.737 |
| IDIVERSA B3 🔴 | 1.440 | -0,83% | -0,83% | 1.434 | 1.478 |
| IBOVESPA 🔴 | 168.866 | -0,83% | -0,86% | 168.363 | 172.277 |
| IBEW 🔴 | 1.426 | -0,83% | -0,83% | 1.422 | 1.456 |
| I DIVIDENDOS 🔴 | 11.776 | -0,85% | -0,85% | 11.753 | 12.028 |
| IGC TRADE 🔴 | 7.495 | -0,86% | -0,86% | 7.472 | 7.650 |
| ITAG 🔴 | 36.347 | -0,87% | -0,87% | 36.240 | 37.104 |
| UTILITIES 🔴 | 18.318 | -0,92% | -0,89% | 18.256 | 18.816 |
| SMALL CAP 🔴 | 2.079 | -1,05% | -1,05% | 2.063 | 2.151 |
| AGFS 🔴 | 1.398 | -1,06% | -1,06% | 1.386 | 1.435 |
| IBEP 🔴 | 1.671 | -1,07% | -1,12% | 1.664 | 1.707 |
| BDRX 🔴 | 27.735 | -1,30% | -0,12% | 27.458 | 28.049 |
| GPTW 🔴 | 1.274 | -1,55% | -1,55% | 1.263 | 1.325 |
| IFINANCEIRO 🔴 | 16.808 | -1,64% | -1,82% | 16.723 | 17.323 |
| IBHB 🔴 | 1.703 | -2,01% | -2,07% | 1.684 | 1.803 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (04/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 07/12**. Oscilação do dia, aluguel, termo e opções: **BDI de 07/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
>
> Entram no ranking os 452 papéis com volume mediano acima de R$ 1.000.000 por dia (ação 202 · ETF/FII 162 · BDR 70 · outro 10 · unit 8).

> [!warning] 2 papéis líquidos ficaram de fora dos rankings de período
>
> **AZUL53**, **M1RN34** tiveram desdobramento ou grupamento que a nossa série ainda não absorveu. A variação deles no período seria inventada, não medida.
>
> A barreira poupou 45 suspeitas que caíram no pregão de 26/10 — queda de 50% num dia de circuit breaker é indistinguível de um desdobramento 1:2 para quem só olha a razão — e 96 em que o preço voltou depois, o que desdobramento não faz.

### Maiores altas e baixas · ações e units

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 06/12 · 186 papéis | **AZEV4** +6,8% · **NATU3** +6,5% · **POSI3** +5,2% | **MGLU3** -12,6% · **AZUL3** -7,8% · **AZEV3** -7,6% |
| mês | 07/11 · 186 papéis | **HAPV3** +64,5% · **MGLU3** +54,5% · **ARML3** +47,9% | **ONCO3** -48,0% · **PMAM3** -46,2% · **BRKM5** -40,6% |
| ano ⚠️ | 01/01 · 180 papéis | **JSLG3** +112,2% · **AZEV3** +107,6% · **TASA4** +104,7% | **AZEV4** -85,0% · **ONCO3** -81,2% · **BHIA3** -80,3% |
| 360 dias ⚠️ | 12/12/2025 · 178 papéis | **AZEV3** +107,6% · **TASA4** +97,1% · **CBAV3** +80,9% | **AZEV4** -86,3% · **BHIA3** -80,1% · **BRKM5** -76,1% |

### BDRs — separados de propósito

A variação de um BDR é a empresa lá fora multiplicada pelo dólar. É informação boa e responde outra pergunta: misturá-la com ação brasileira faria o ranking da B3 falar sobre Nasdaq.

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 06/12 · 69 papéis | **C2OI34** +8,3% · **STOC34** +3,8% · **M1TA34** +3,0% | **TSLA34** -11,0% · **O1KT34** -10,4% · **SKHY34** -7,7% |
| mês | 07/11 · 68 papéis | **P2AN34** +49,4% · **F1TN34** +45,9% · **Z2SC34** +42,1% | **M2ST34** -47,8% · **IBIT39** -35,6% · **NVDC34** -28,4% |
| ano ⚠️ | 01/01 · 64 papéis | **D1EL34** +170,5% · **P2AN34** +155,4% · **O1KT34** +143,3% | **M2ST34** -57,4% · **C2OI34** -56,2% · **ORCL34** -50,4% |
| 360 dias ⚠️ | 12/12/2025 · 64 papéis | **MUTC34** +194,2% · **D1EL34** +168,5% · **P2AN34** +152,4% | **C2OI34** -61,4% · **M2ST34** -61,2% · **STOC34** -48,9% |

### ETFs e FIIs

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 06/12 · 138 papéis | **PFIN11** +4,5% · **IFRA11** +3,2% · **HSML11** +1,4% | **ETHE11** -6,4% · **SOLH11** -6,2% · **CHIP11** -4,2% |
| mês | 07/11 · 136 papéis | **HIGH11** +12,2% · **SMAL11** +5,7% · **SMAC11** +5,4% | **XBCI11** -50,3% · **QBTC11** -35,1% · **COIN11** -35,1% |
| ano ⚠️ | 01/01 · 128 papéis | **CHIP11** +20,3% · **VXXV11** +14,6% · **SPBZ11** +14,2% | **TGAR11** -67,9% · **COIN11** -55,9% · **SOLH11** -50,9% |
| 360 dias ⚠️ | 12/12/2025 · 125 papéis | **CHIP11** +24,9% · **VXXV11** +20,8% · **SPBZ11** +15,9% | **TGAR11** -65,8% · **COIN11** -57,4% · **SOLH11** -53,6% |

<small>⚠️ marca a janela que atravessa 26/10, o pregão do circuit breaker: dos dois lados dessa data o mercado não é o mesmo, e a variação acumulada mistura os dois.</small>

### Para onde foi o dinheiro no dia

| por volume financeiro | por número de negócios |
|---|---|
| **PETR4** <small>ação</small> R$ 1.348.469.784 | **MXRF11** <small>ETF/FII</small> 87.620 negócios |
| **EMBJ3** <small>ação</small> R$ 988.124.537 | **MGLU3** <small>ação</small> 75.105 negócios |
| **VALE3** <small>ação</small> R$ 955.602.206 | **NVDC34** <small>BDR</small> 65.457 negócios |
| **MGLU3** <small>ação</small> R$ 792.504.203 | **BOVA11** <small>ETF/FII</small> 59.479 negócios |
| **BPAC11** <small>unit</small> R$ 776.618.224 | **PETR4** <small>ação</small> 49.694 negócios |
| **BOVA11** <small>ETF/FII</small> R$ 729.953.757 | **BPAC11** <small>unit</small> 43.017 negócios |

<small>Aqui entra toda classe de ativo. Dinheiro negociado em BDR é fluxo real da B3: escondê-lo seria mentir sobre para onde o dinheiro foi, ainda que o papel acompanhe uma empresa de fora.</small>

### Aluguel: o custo de ficar vendido

| papel | posição em aberto | taxa do tomador | de quando |
|---|---|---|---|
| **BOVA11** | R$ 23.325.676.100 | 0,38% a.a. <small>47 ctr</small> | hoje |
| **PETR4** | R$ 13.278.757.049 | 0,30% a.a. <small>293 ctr</small> | hoje |
| **VALE3** | R$ 9.479.108.026 | 0,04% a.a. <small>712 ctr</small> | 04/12 |
| **ITUB4** | R$ 7.844.206.499 | 0,07% a.a. <small>87 ctr</small> | 04/12 |
| **BBAS3** | R$ 7.051.871.923 | 0,43% a.a. <small>996 ctr</small> | hoje |
| **PETR3** | R$ 6.085.616.777 | 3,24% a.a. <small>463 ctr</small> | hoje |
| **BOVV11** | R$ 5.565.207.941 | 0,15% a.a. <small>68 ctr</small> | hoje |
| **BBSE3** | R$ 5.019.494.640 | 0,20% a.a. <small>629 ctr</small> | 04/12 |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **INTB3** | 25,58% a.a. | R$ 4.281.183 | caindo · 31,0% → 25,6% desde 19/11 |
| **CSMG3** | 21,81% a.a. | R$ 49.434.301 | subindo · 0,5% → 21,8% desde 19/11 |
| **YDUQ3** | 15,99% a.a. | R$ 34.713.162 | caindo · 21,3% → 16,0% desde 19/11 |
| **NATU3** | 13,41% a.a. | R$ 31.959.685 | subindo · 2,4% → 13,4% desde 19/11 |
| **GGPS3** | 12,48% a.a. | R$ 9.392.599 | caindo · 13,2% → 12,5% desde 19/11 |
| **CYRE3** | 11,71% a.a. | R$ 43.061.518 | caindo · 19,9% → 11,7% desde 19/11 |
| **VIVA3** | 7,97% a.a. | R$ 17.096.812 | caindo · 10,9% → 8,0% desde 19/11 |
| **AZZA3** | 7,54% a.a. | R$ 13.991.239 | caindo · 9,2% → 7,5% desde 19/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **MRVE3** <small>ação</small> | MRV | 1 | 182d | 1.740.300 |
| **PGMN3** <small>ação</small> | PAGUE MENOS | 2 | 180d | 360.000 |
| **EQTL3** <small>ação</small> | EQUATORIAL | 2 | 43d | 301.000 |
| **CVCB3** <small>ação</small> | CVC BRASIL | 1 | 60d | 300.000 |
| **AXIA3** <small>ação</small> | AXIA ENERGIA | 6 | 56d | 292.743 |
| **PETR4** <small>ação</small> | PETROBRAS | 12 | 50d | 221.200 |
| **VALE3** <small>ação</small> | VALE | 5 | 178d | 182.400 |
| **MGLU3** <small>ação</small> | MAGAZ LUIZA | 3 | 44d | 170.000 |

<small>80 papéis em 146 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-07.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.693,965 | 18 | 3.080.609 |
| longo | `WDOG27` | 5.727,161 | 38 | 6.244 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,583%** para atravessar esse pedaço — **+0,0292% por dia útil**, ou **+7,60% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,68% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,65% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +6,64% · `DDIF28` +6,65% · `DDIJ28` +6,65%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **1,0 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

### Por que a diferença entre o futuro e a PTAX engana

> [!note] Hoje não dá para medir esse pedaço
> PTAX é de 2026-12-08 e o boletim é de 2026-12-07. Comparar o ajuste de um dia com a PTAX de outro é exatamente o erro que esta seção existe para explicar, então o número não sai.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0292% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Aço laminado** | 3,03% | z 3,7 | internacional |
| **Trigo** | 5,07% | z 2,8 | internacional |
| **Suíno (EUA)** | 7,32% | z 3,8 | internacional |
| **PPLT (Platina)** | volume 0,48× a mediana | abaixo do normal | fluxo de ETF |
| **CPER (Cobre)** | volume 0,32× a mediana | abaixo do normal | fluxo de ETF |
| **DBB (Metais industriais)** | volume 2,38× a mediana | acima do normal | fluxo de ETF |
| **USO (Petróleo WTI)** | volume 0,40× a mediana | abaixo do normal | fluxo de ETF |
| **SOYB (Soja)** | volume 2,08× a mediana | acima do normal | fluxo de ETF |
| **Dólar (PTAX)** | 1,80% | z 2.82 (mediana/MAD) | Brasil |
| **CSMG3 · aluguel** | 0,5% → 21,8% a.a. | 47,4× em 12 pregões | custo de ficar vendido |
| **NATU3 · aluguel** | 2,4% → 13,4% a.a. | 5,6× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 08/12 às 19:08 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 08/12 às 19:08 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 08/12 às 19:08 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 08/12 às 19:08 |
| Índices da B3 | B3 · acervo diário de índices | 08/12/2026 03:18 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 08/12 às 19:08 |
| O lado | medido sobre o painel do próprio site | 08/12 às 19:08 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

