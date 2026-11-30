---
title: "🌍 Mercados"
date: 2026-11-30
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-11-27
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-11-30 · **Ibovespa (fechamento oficial)**: 2026-11-27 · **Dólar (PTAX)**: 2026-11-27 · **Curva de juros**: 2026-11-27 · **O lado (painel de vantagem)**: 2026-11-27
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1021 pregões (2022-10-25 a 2026-11-27), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | bolsa cai com dolar e juro em queda · Ibovespa -0.13%, dólar -3.51%, juro -41 p.b. | FORA | 78 casos · subiu em 37,2% (± 5,7 p.p.) · p=0,024 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | acima da média de 21 dias · média de 21 abaixo da de 63 | FORA | 170 casos · subiu em 54,1% (± 3,8 p.p.) · p=0,283 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.09% no dia seguint | FORA | 126 casos · subiu em 45,2% (± 4,5 p.p.) · p=0,285 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje -41 p.b. | FORA | 126 casos · subiu em 42,9% (± 4,5 p.p.) · p=0,109 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 0.13% contra 0.95% típicos de 21 dias — abaixo do normal | NÃO DÁ LADO · DIMENSIONA | razão 0.14 contra a mediana de 21 dias | dia parado costuma anteceder dia grande; não confundir calma com segurança |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-11-27: **176.573** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 176.573 pts | -0,13% | 5,15% | 9,59% | 11,32% |
| Dólar (PTAX) 🔴 | R$ 5,5430 | -3,51% | 2,25% | 0,74% | 3,67% |
| DI 2030 🔴 | 13,930% | -40 p.b. | -128 p.b. | 75 p.b. | 116 p.b. |
| Dólar futuro (WDOZ26) | 5.576,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-11-27); dólar pela PTAX do Banco Central em 2026-11-27, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 43 vencimentos negociados em 2026-11-27

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,68% | 13,67% | 13,79% | 13,98% | 14,13% | **45 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 45 p.b. — 69 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟡 **bolsa cai com dolar e juro em queda** em 2026-11-27
>
> Ibovespa -0,13% · dólar -3,51% · juro -40 p.b.
>
> Nos últimos 21 pregões, **12 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.423** | 55 | -0.428 | -0.159 ⚠️ |
| Ibovespa × juro | **-0.621** | 38 | -0.728 | -0.593 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (22 pregões): Ibovespa × dólar **-0.346** · Ibovespa × juro **-0.665**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.681,70 US$/oz | 1,16% | -5,57% | -15,19% | -13,23% |
| Cobre 🟢 | 5,60 US$/lb | 1,50% | -13,30% | -0,54% | 4,04% |
| Petróleo Brent 🔴 | 91,67 US$/bbl | -3,95% | -22,08% | 50,65% | 43,80% |
| Dollar Index 🟢 | 104,17 pontos | 0,15% | 2,25% | 5,99% | 5,23% |
| Juro EUA 10 anos 🟢 | 4,94 % a.a. | 9 p.b. | 1 p.b. | 77 p.b. | 85 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Prata 🟢 | 44,21 US$/oz | 2,40% | -9,96% | -36,97% | -24,34% |
| Paládio 🟢 | 894,00 US$/oz | 1,73% | -9,20% | -45,13% | -39,28% |
| Ouro 🟢 | 3.681,70 US$/oz | 1,16% | -5,57% | -15,19% | -13,23% |
| Platina 🟢 | 1.320,60 US$/oz | 0,51% | -8,16% | -35,09% | -20,21% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Cobre 🟢 | 5,60 US$/lb | 1,50% | -13,30% | -0,54% | 4,04% |
| Alumínio 🔴 | 2.790,00 US$/t | -1,14% | -15,72% | -4,00% | -2,48% |
| Aço laminado 🟢 | 1.407,00 US$/t | 0,29% | 4,45% | 50,48% | 56,16% |
| Minério de ferro 🟢 | 90,69 US$/t | 0,06% | -0,02% | -15,35% | -15,52% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 91,67 US$/bbl | -3,95% | -22,08% | 50,65% | 43,80% |
| Gás natural 🔴 | 3,45 US$/MMBtu | -1,09% | 19,15% | -6,32% | -34,71% |
| Gasolina 🟢 | 2,47 US$/gal | 0,90% | -25,54% | 44,60% | 34,45% |
| Petróleo WTI 🟢 | 83,82 US$/bbl | 0,89% | -19,50% | 45,98% | 39,51% |
| Óleo de aquecimento 🔴 | 3,71 US$/gal | -0,23% | -22,64% | 74,76% | 56,84% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aveia 🟢 | 370,25 ¢/bu | 6,39% | 7,71% | 22,40% | 24,87% |
| Trigo 🟢 | 600,25 ¢/bu | 5,96% | -0,54% | 18,39% | 11,67% |
| Milho 🟢 | 462,75 ¢/bu | 3,58% | 3,35% | 5,11% | 5,95% |
| Óleo de soja 🟢 | 59,71 ¢/lb | 1,44% | -9,39% | 24,21% | 16,26% |
| Farelo de soja 🔴 | 364,00 US$/t | -0,63% | 12,14% | 23,60% | 19,46% |
| Soja 🟢 | 1.272,25 ¢/bu | 0,47% | 4,09% | 23,46% | 15,11% |
| Arroz 🟢 | 18,81 US$/cwt | 0,29% | 7,89% | 96,04% | 85,96% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Algodão 🟢 | 83,75 ¢/lb | 3,31% | 7,61% | 30,31% | 34,80% |
| Açúcar 🔴 | 18,26 ¢/lb | -2,72% | -5,68% | 21,65% | 23,38% |
| Café arábica 🟢 | 280,85 ¢/lb | 1,89% | -2,21% | -19,47% | -30,75% |
| Cacau 🟢 | 5.385,00 US$/t | 1,57% | -1,25% | -11,21% | -0,30% |
| Suco de laranja 🔴 | 123,35 ¢/lb | -1,52% | 6,94% | -39,89% | -18,28% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suíno (EUA) 🟢 | 50,97 ¢/lb | 2,10% | -13,42% | -40,10% | -36,68% |
| Bezerro (EUA) 🟢 | 331,20 ¢/lb | 1,12% | -1,95% | -5,44% | 0,40% |
| Boi gordo (EUA) 🟢 | 224,35 ¢/lb | 0,46% | 0,16% | -3,30% | 2,69% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **27/11/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **29/11/2026 07:00** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IBHB 🟢 | 1.893 | 5,28% | 4,64% | 1.809 | 1.970 |
| IMOBILIARIO 🟢 | 1.264 | 4,98% | 4,98% | 1.204 | 1.314 |
| IFIX 🟢 | 3.664 | 2,40% | 2,32% | 3.581 | 3.670 |
| GPTW 🟢 | 1.375 | 2,38% | 2,31% | 1.344 | 1.429 |
| SMALL CAP 🟢 | 2.226 | 2,34% | 2,34% | 2.175 | 2.315 |
| IFIL 🟢 | 1.618 | 2,21% | 2,15% | 1.583 | 1.624 |
| IFINANCEIRO 🟢 | 18.435 | 2,17% | 2,16% | 18.045 | 19.402 |
| ICONSUMO 🟢 | 2.925 | 1,46% | 1,46% | 2.883 | 3.063 |
| IEE 🟢 | 132.206 | 1,42% | 1,38% | 130.402 | 136.814 |
| ICO2 🟢 | 3.242 | 1,31% | 1,31% | 3.200 | 3.391 |
| UTILITIES 🟢 | 19.226 | 0,96% | 0,94% | 19.047 | 19.991 |
| ISE 🟢 | 4.363 | 0,74% | 0,72% | 4.332 | 4.543 |
| IDIVERSA B3 🟢 | 1.526 | 0,59% | 0,59% | 1.517 | 1.591 |
| IBOV SD TR 🟢 | 2.010 | 0,30% | 0,25% | 2.003 | 2.080 |
| IGNM 🟢 | 4.638 | 0,26% | 0,24% | 4.627 | 4.808 |
| IBEP 🟢 | 1.755 | 0,17% | 0,17% | 1.752 | 1.819 |
| AGFS 🟢 | 1.457 | 0,14% | 0,00% | 1.456 | 1.511 |
| IVBX2 🟢 | 19.130 | 0,13% | 0,11% | 19.082 | 19.963 |
| IBEW 🟢 | 1.497 | 0,07% | 0,07% | 1.492 | 1.551 |
| IGC 🔴 | 27.235 | -0,01% | -0,01% | 27.130 | 28.322 |
| I DIVIDENDOS 🔴 | 12.434 | -0,03% | -0,04% | 12.378 | 12.932 |
| ITAG 🔴 | 38.031 | -0,03% | -0,04% | 37.862 | 39.574 |
| IGC TRADE 🔴 | 7.841 | -0,08% | -0,08% | 7.807 | 8.162 |
| IBOVESPA 🔴 | 176.573 | -0,13% | -0,14% | 175.898 | 183.625 |
| IBRASIL 🔴 | 6.899 | -0,13% | -0,13% | 6.871 | 7.177 |
| IBRX100 🔴 | 74.241 | -0,16% | -0,16% | 73.934 | 77.232 |
| IBRX50 🔴 | 29.758 | -0,27% | -0,28% | 29.626 | 30.981 |
| IBLV 🔴 | 1.373 | -0,44% | -0,44% | 1.366 | 1.423 |
| MIDLARGE CAP 🔴 | 3.639 | -0,46% | -0,46% | 3.625 | 3.789 |
| IBEE 🔴 | 4.964 | -0,68% | -0,78% | 4.947 | 5.192 |
| INDX 🔴 | 30.957 | -1,76% | -1,76% | 30.957 | 31.811 |
| BDRX 🔴 | 27.622 | -2,23% | -2,19% | 27.275 | 28.241 |
| IMATBASICOS 🔴 | 6.165 | -2,31% | -2,31% | 6.161 | 6.339 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (26/11/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 17/11**. Oscilação do dia, aluguel, termo e opções: **BDI de 27/11**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
>
> Entram no ranking os 444 papéis com volume mediano acima de R$ 1.000.000 por dia (ação 199 · ETF/FII 162 · BDR 67 · outro 9 · unit 7).

> [!warning] 4 papéis líquidos ficaram de fora dos rankings de período
>
> **AZUL53**, **BEEF1**, **M1RN34**, **RCSL4** tiveram desdobramento ou grupamento que a nossa série ainda não absorveu. A variação deles no período seria inventada, não medida.
>
> A barreira poupou 45 suspeitas que caíram no pregão de 26/10 — queda de 50% num dia de circuit breaker é indistinguível de um desdobramento 1:2 para quem só olha a razão — e 99 em que o preço voltou depois, o que desdobramento não faz.

### Maiores altas e baixas · ações e units

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 16/11 · 205 papéis | **AZEV3** +31,1% · **LJQQ3** +17,5% · **HAPV3** +12,5% | **PMAM3** -12,0% · **ONCO3** -6,5% · **CURY3** -4,2% |
| mês ⚠️ | 18/10 · 205 papéis | **SUZB3** +28,7% · **EMBJ3** +20,0% · **TIMS3** +18,9% | **MOVI3** -64,1% · **SIMH3** -61,0% · **HBOR3** -61,0% |
| ano ⚠️ | 01/01 · 198 papéis | **AZEV3** +129,4% · **TASA4** +110,6% · **JSLG3** +96,3% | **AZTE3** -82,7% · **AZEV4** -82,1% · **BHIA3** -79,0% |
| 360 dias ⚠️ | 22/11/2025 · 196 papéis | **CBAV3** +129,3% · **JSLG3** +117,1% · **TASA4** +113,8% | **AZEV4** -85,0% · **AZTE3** -81,8% · **BHIA3** -80,7% |

### BDRs — separados de propósito

A variação de um BDR é a empresa lá fora multiplicada pelo dólar. É informação boa e responde outra pergunta: misturá-la com ação brasileira faria o ranking da B3 falar sobre Nasdaq.

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 16/11 · 67 papéis | **BCPX39** +3,6% · **SPCX34** +2,8% · **BSIL39** +1,8% | **STOC34** -8,4% · **NIKE34** -6,8% · **D1DG34** -6,6% |
| mês ⚠️ | 18/10 · 66 papéis | **LILY34** +27,5% · **BERK34** +25,3% · **WALM34** +22,3% | **XPBR31** -43,9% · **ITLC34** -30,8% · **D1DG34** -27,8% |
| ano ⚠️ | 01/01 · 63 papéis | **D1EL34** +165,6% · **MUTC34** +153,5% · **A1MD34** +143,3% | **STOC34** -49,0% · **C2OI34** -47,1% · **NIKE34** -39,2% |
| 360 dias ⚠️ | 22/11/2025 · 63 papéis | **MUTC34** +258,0% · **D1EL34** +179,0% · **A1MD34** +160,6% | **C2OI34** -47,8% · **STOC34** -47,6% · **BABA34** -39,5% |

### ETFs e FIIs

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 16/11 · 156 papéis | **HSLG11** +3,0% · **KORE11** +2,0% · **PCIP11** +2,0% | **BDIF11** -3,2% · **PVBI11** -3,0% · **XBCI11** -3,0% |
| mês ⚠️ | 18/10 · 154 papéis | **DOLA11** +14,3% · **USDB11** +13,9% · **DOLX11** +13,8% | **TGAR11** -38,2% · **HIGH11** -31,4% · **VGHF11** -30,2% |
| ano ⚠️ | 01/01 · 143 papéis | **CHIP11** +33,0% · **UTEC11** +18,5% · **SPBZ11** +15,5% | **TGAR11** -67,0% · **VGHF11** -46,6% · **TRXF11** -44,7% |
| 360 dias ⚠️ | 22/11/2025 · 137 papéis | **CHIP11** +50,5% · **UTEC11** +27,1% · **VXXV11** +21,5% | **TGAR11** -64,7% · **TRXF11** -46,2% · **VGHF11** -46,1% |

<small>⚠️ marca a janela que atravessa 26/10, o pregão do circuit breaker: dos dois lados dessa data o mercado não é o mesmo, e a variação acumulada mistura os dois.</small>

### Para onde foi o dinheiro no dia

| por volume financeiro | por número de negócios |
|---|---|
| **PETR4** <small>ação</small> R$ 1.048.938.654 | **BBAS3** <small>ação</small> 61.229 negócios |
| **VALE3** <small>ação</small> R$ 1.037.385.239 | **MXRF11** <small>ETF/FII</small> 51.165 negócios |
| **BBAS3** <small>ação</small> R$ 978.980.690 | **BOVA11** <small>ETF/FII</small> 46.443 negócios |
| **BOVA11** <small>ETF/FII</small> R$ 693.878.916 | **NVDC34** <small>BDR</small> 45.410 negócios |
| **B3SA3** <small>ação</small> R$ 628.511.867 | **VALE3** <small>ação</small> 38.776 negócios |
| **EMBJ3** <small>ação</small> R$ 573.084.586 | **MGLU3** <small>ação</small> 38.027 negócios |

<small>Aqui entra toda classe de ativo. Dinheiro negociado em BDR é fluxo real da B3: escondê-lo seria mentir sobre para onde o dinheiro foi, ainda que o papel acompanhe uma empresa de fora.</small>

### Aluguel: o custo de ficar vendido

| papel | posição em aberto | taxa do tomador | de quando |
|---|---|---|---|
| **BOVA11** | R$ 23.043.626.368 | 0,62% a.a. <small>2.244 ctr</small> | hoje |
| **PETR4** | R$ 10.574.643.951 | 1,01% a.a. <small>273 ctr</small> | hoje |
| **VALE3** | R$ 9.608.651.664 | 0,04% a.a. <small>55 ctr</small> | 26/11 |
| **ITUB4** | R$ 7.558.771.343 | 0,08% a.a. <small>270 ctr</small> | hoje |
| **BBAS3** | R$ 7.526.862.755 | 0,65% a.a. <small>335 ctr</small> | 26/11 |
| **PETR3** | R$ 6.973.813.656 | 3,75% a.a. <small>39 ctr</small> | hoje |
| **BOVV11** | R$ 5.866.612.537 | 0,13% a.a. <small>36 ctr</small> | hoje |
| **BBSE3** | R$ 4.630.621.321 | 0,12% a.a. <small>379 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 9 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 49,63% a.a. | R$ 13.023.239 | subindo · 31,4% → 49,6% desde 16/11 |
| **CMIN3** | 46,50% a.a. | R$ 1.123.832 | caindo · 50,4% → 46,5% desde 16/11 |
| **BEEF3** | 42,80% a.a. | R$ 11.831.915 | subindo · 3,1% → 42,8% desde 16/11 |
| **INTB3** | 30,28% a.a. | R$ 2.555.559 | subindo · 27,1% → 30,3% desde 16/11 |
| **BRKM5** | 22,46% a.a. | R$ 1.842.737 | caindo · 24,0% → 22,5% desde 16/11 |
| **MBRF3** | 21,54% a.a. | R$ 33.415.685 | subindo · 18,2% → 21,5% desde 16/11 |
| **FRAS3** | 19,47% a.a. | R$ 154.266 | caindo · 20,9% → 19,5% desde 16/11 |
| **ORVR3** | 16,28% a.a. | R$ 30.761.456 | caindo · 19,6% → 16,3% desde 16/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **POMO4** <small>ação</small> | MARCOPOLO | 3 | 41d | 950.800 |
| **COGN3** <small>ação</small> | COGNA ON | 6 | 28d | 818.300 |
| **VAMO3** <small>ação</small> | VAMOS | 5 | 55d | 754.100 |
| **CSNA3** <small>ação</small> | SID NACIONAL | 4 | 113d | 402.600 |
| **SPXH11** <small>ETF/FII</small> | TREND SP BRL | 1 | 60d | 356.345 |
| **TGMA3** <small>ação</small> | TEGMA | 1 | 40d | 320.000 |
| **USIM5** <small>ação</small> | USIMINAS | 2 | 115d | 262.000 |
| **ANIM3** <small>ação</small> | ANIMA | 3 | 30d | 167.100 |

<small>90 papéis em 162 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-11-27.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOZ26` | 5.527,767 | 2 | 4.212.822 |
| longo | `WDOF27` | 5.560,853 | 24 | 312.367 |

Entre os dois vão **22 dias úteis**, e o mercado cobra **+0,599%** para atravessar esse pedaço — **+0,0272% por dia útil**, ou **+7,07% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,67% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+6,16% ao ano**.

> [!warning] As duas curvas discordaram hoje
> O juro em dólar deduzido aqui (+6,16%) está longe do que a B3 publica no DDI (`DDIX27` +10,61% · `DDIZ27` +10,26% · `DDIF28` +10,00%). Alguma perna está com dado ruim; trate o carrego de hoje com desconfiança.

### Por que a diferença entre o futuro e a PTAX engana

| ajuste do `WDOZ26` contra a PTAX | **-0,275%** |
|---|---|
| carrego de verdade, nos 2 dias úteis que faltam para o vencimento | +0,054% |
| **sobra, que não é carrego** | **-0,329%** |

A sobra não é o mercado apostando em alta do dólar. A PTAX é fixada por volta das 13h; o ajuste do futuro sai no fechamento. São cinco horas de pregão entre uma medida e outra, e tudo que o dólar andou nesse intervalo aparece como se fosse prêmio.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0272% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Milho** | 3,58% | z 2,6 | internacional |
| **Trigo** | 5,96% | z 3,2 | internacional |
| **EWZ (Brasil em NY)** | 9,81% | z 4,2 | internacional |
| **CPER (Cobre)** | volume 0,47× a mediana | abaixo do normal | fluxo de ETF |
| **USO (Petróleo WTI)** | volume 0,40× a mediana | abaixo do normal | fluxo de ETF |
| **BNO (Petróleo Brent)** | volume 0,33× a mediana | abaixo do normal | fluxo de ETF |
| **UNG (Gás natural)** | volume 0,40× a mediana | abaixo do normal | fluxo de ETF |
| **DBA (Agrícolas)** | volume 2,19× a mediana | acima do normal | fluxo de ETF |
| **CORN (Milho)** | volume 3,69× a mediana | acima do normal | fluxo de ETF |
| **EWG (Alemanha)** | volume 0,49× a mediana | abaixo do normal | fluxo de ETF |
| **EWZ (Brasil)** | volume 1,95× a mediana | acima do normal | fluxo de ETF |
| **EWZS (Small caps Brasil)** | volume 3,11× a mediana | acima do normal | fluxo de ETF |
| **IEF (Treasury 7-10a)** | volume 0,47× a mediana | abaixo do normal | fluxo de ETF |
| **Dólar (PTAX)** | -3,51% | z -5.96 (mediana/MAD) | Brasil |
| **BEEF3 · aluguel** | 3,1% → 42,8% a.a. | 13,7× em 9 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 30/11 às 06:27 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 30/11 às 06:27 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 30/11 às 06:27 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 30/11 às 06:27 |
| Índices da B3 | B3 · acervo diário de índices | 29/11/2026 07:00 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 30/11 às 06:27 |
| O lado | medido sobre o painel do próprio site | 30/11 às 06:27 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

