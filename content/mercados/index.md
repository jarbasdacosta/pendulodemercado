---
title: "🌍 Mercados"
date: 2026-12-01
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-11-30
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-01 · **Ibovespa (fechamento oficial)**: 2026-11-30 · **Dólar (PTAX)**: 2026-12-01 · **Curva de juros**: 2026-11-30 · **O lado (painel de vantagem)**: 2026-11-30
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1022 pregões (2022-10-25 a 2026-11-30), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | bolsa sobe com dólar em alta e juro em queda · Ibovespa +1.01%, dólar +0.13%, juro -13 p.b | FORA | 107 casos · subiu em 50,5% (± 4,8 p.p.) · p=0,923 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | acima da média de 21 dias · média de 21 abaixo da de 63 | FORA | 170 casos · subiu em 54,1% (± 3,8 p.p.) · p=0,283 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.077% no dia seguin | FORA | 126 casos · subiu em 46,0% (± 4,5 p.p.) · p=0,373 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje -13 p.b. | FORA | 126 casos · subiu em 42,9% (± 4,5 p.p.) · p=0,109 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 1.01% contra 0.95% típicos de 21 dias — dentro do normal | NÃO DÁ LADO · DIMENSIONA | razão 1.06 contra a mediana de 21 dias | nada a ajustar por volatilidade |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-11-30: **178.348** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🟢 | 178.348 pts | 1,01% | 6,21% | 10,69% | 8,45% |
| Dólar (PTAX) 🟢 | R$ 5,5686 | 0,33% | 0,33% | 1,20% | 4,27% |
| DI 2030 🔴 | 13,800% | -13 p.b. | -141 p.b. | 62 p.b. | 116 p.b. |
| Dólar futuro (WDOF27) | 5.607,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-11-30); dólar pela PTAX do Banco Central em 2026-12-01, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 43 vencimentos negociados em 2026-11-30

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,58% | 13,55% | 13,71% | 13,92% | 14,07% | **49 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 49 p.b. — 72 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟡 **bolsa sobe com dólar em alta e juro em queda** em 2026-11-30
>
> Ibovespa +1,01% · dólar +0,13% · juro -13 p.b.
>
> Nos últimos 21 pregões, **11 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.529** | 32 | -0.456 | -0.201 ⚠️ |
| Ibovespa × juro | **-0.614** | 41 | -0.725 | -0.596 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (23 pregões): Ibovespa × dólar **-0.342** · Ibovespa × juro **-0.667**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🔴 | 3.631,20 US$/oz | -0,94% | -0,94% | -16,35% | -14,42% |
| Cobre 🟢 | 5,59 US$/lb | 2,42% | 2,42% | -0,64% | 3,94% |
| Petróleo Brent 🔴 | 92,03 US$/bbl | -3,79% | -3,79% | 51,24% | 44,36% |
| Dollar Index 🟢 | 104,74 pontos | 0,34% | 0,34% | 6,58% | 5,81% |
| Juro EUA 10 anos 🟢 | 5,05 % a.a. | 13 p.b. | 13 p.b. | 89 p.b. | 91 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Paládio 🟢 | 890,50 US$/oz | 1,68% | 1,68% | -45,34% | -39,52% |
| Prata 🟢 | 43,35 US$/oz | 1,02% | 1,02% | -38,18% | -25,79% |
| Ouro 🔴 | 3.631,20 US$/oz | -0,94% | -0,94% | -16,35% | -14,42% |
| Platina 🔴 | 1.289,40 US$/oz | -0,82% | -0,82% | -36,62% | -22,09% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aço laminado 🟢 | 1.441,00 US$/t | 2,71% | 2,71% | 54,12% | 58,70% |
| Cobre 🟢 | 5,59 US$/lb | 2,42% | 2,42% | -0,64% | 3,94% |
| Alumínio 🟢 | 2.837,00 US$/t | 0,36% | 0,36% | -2,38% | -0,84% |
| Minério de ferro 🟢 | 90,71 US$/t | 0,02% | 0,00% | -15,33% | -15,41% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo WTI 🟢 | 86,34 US$/bbl | 4,78% | 4,78% | 50,37% | 43,71% |
| Gasolina 🟢 | 2,54 US$/gal | 4,36% | 4,36% | 48,96% | 38,50% |
| Petróleo Brent 🔴 | 92,03 US$/bbl | -3,79% | -3,79% | 51,24% | 44,36% |
| Gás natural 🟢 | 3,51 US$/MMBtu | 3,78% | 3,78% | -4,75% | -33,62% |
| Óleo de aquecimento 🟢 | 3,75 US$/gal | 2,85% | 2,85% | 76,82% | 58,69% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aveia 🟢 | 375,00 ¢/bu | 6,01% | 6,01% | 23,97% | 26,48% |
| Trigo 🟢 | 591,25 ¢/bu | 5,49% | 5,49% | 16,62% | 10,00% |
| Milho 🟢 | 460,50 ¢/bu | 4,54% | 4,54% | 4,60% | 5,44% |
| Óleo de soja 🟢 | 59,68 ¢/lb | 2,10% | 2,10% | 24,15% | 16,20% |
| Arroz 🟢 | 18,75 US$/cwt | 1,02% | 1,02% | 95,41% | 87,78% |
| Soja 🟢 | 1.273,25 ¢/bu | 0,97% | 0,97% | 23,56% | 15,20% |
| Farelo de soja 🔴 | 363,60 US$/t | -0,27% | -0,27% | 23,46% | 19,33% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suco de laranja 🟢 | 132,35 ¢/lb | 8,17% | 8,17% | -35,50% | -9,16% |
| Algodão 🟢 | 88,30 ¢/lb | 7,74% | 7,74% | 37,39% | 42,12% |
| Cacau 🟢 | 5.242,00 US$/t | 3,31% | 3,31% | -13,57% | -7,11% |
| Café arábica 🔴 | 263,80 ¢/lb | -3,26% | -3,26% | -24,36% | -35,06% |
| Açúcar 🔴 | 18,27 ¢/lb | -2,19% | -2,19% | 21,72% | 23,45% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suíno (EUA) 🟢 | 60,08 ¢/lb | 13,94% | 13,94% | -29,41% | -26,42% |
| Boi gordo (EUA) 🟢 | 228,55 ¢/lb | 2,26% | 2,26% | -1,49% | 0,62% |
| Bezerro (EUA) 🟢 | 334,33 ¢/lb | 1,91% | 1,91% | -4,55% | -1,39% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **30/11/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **01/12/2026 06:31** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IBHB 🟢 | 1.940 | 2,48% | 2,43% | 1.880 | 1.950 |
| GPTW 🟢 | 1.404 | 2,11% | 2,03% | 1.376 | 1.410 |
| INDX 🟢 | 31.427 | 1,52% | 1,50% | 30.964 | 31.614 |
| BDRX 🟢 | 28.040 | 1,51% | 0,88% | 27.531 | 28.040 |
| IMATBASICOS 🟢 | 6.250 | 1,38% | 1,33% | 6.168 | 6.291 |
| AGFS 🟢 | 1.477 | 1,37% | 1,37% | 1.457 | 1.489 |
| IVBX2 🟢 | 19.386 | 1,34% | 1,29% | 19.128 | 19.503 |
| ISE 🟢 | 4.421 | 1,33% | 1,33% | 4.363 | 4.452 |
| IBEP 🟢 | 1.778 | 1,31% | 1,25% | 1.756 | 1.784 |
| SMALL CAP 🟢 | 2.255 | 1,30% | 1,30% | 2.225 | 2.275 |
| IEE 🟢 | 133.899 | 1,28% | 1,19% | 132.315 | 135.032 |
| IDIVERSA B3 🟢 | 1.545 | 1,25% | 1,25% | 1.526 | 1.555 |
| IGNM 🟢 | 4.694 | 1,21% | 1,21% | 4.638 | 4.722 |
| ICO2 🟢 | 3.281 | 1,20% | 1,14% | 3.244 | 3.308 |
| UTILITIES 🟢 | 19.442 | 1,12% | 1,08% | 19.234 | 19.599 |
| I DIVIDENDOS 🟢 | 12.571 | 1,10% | 1,00% | 12.446 | 12.587 |
| IGC TRADE 🟢 | 7.924 | 1,06% | 1,06% | 7.841 | 7.942 |
| IMOBILIARIO 🟢 | 1.277 | 1,03% | 1,03% | 1.260 | 1.292 |
| IGC 🟢 | 27.513 | 1,02% | 1,02% | 27.235 | 27.606 |
| ITAG 🟢 | 38.416 | 1,01% | 1,01% | 38.031 | 38.512 |
| IBOVESPA 🟢 | 178.348 | 1,01% | 0,98% | 176.621 | 178.847 |
| IBEW 🟢 | 1.512 | 1,00% | 0,93% | 1.497 | 1.517 |
| IBRX100 🟢 | 74.974 | 0,99% | 0,96% | 74.262 | 75.167 |
| IBRASIL 🟢 | 6.967 | 0,99% | 0,99% | 6.899 | 6.986 |
| IBRX50 🟢 | 30.048 | 0,97% | 0,96% | 29.763 | 30.116 |
| MIDLARGE CAP 🟢 | 3.674 | 0,96% | 0,93% | 3.640 | 3.681 |
| IFINANCEIRO 🟢 | 18.606 | 0,93% | 0,88% | 18.396 | 18.764 |
| ICONSUMO 🟢 | 2.948 | 0,79% | 0,75% | 2.919 | 2.982 |
| IFIX 🟢 | 3.691 | 0,74% | 0,74% | 3.664 | 3.697 |
| IBLV 🟢 | 1.383 | 0,73% | 0,73% | 1.370 | 1.385 |
| IFIL 🟢 | 1.629 | 0,68% | 0,68% | 1.618 | 1.634 |
| IBEE 🟢 | 4.996 | 0,64% | 0,48% | 4.951 | 5.027 |
| IBOV SD TR 🟢 | 2.022 | 0,60% | 0,55% | 2.011 | 2.035 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (27/11/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 17/11**. Oscilação do dia, aluguel, termo e opções: **BDI de 30/11**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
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
| **BOVA11** | R$ 23.495.640.880 | 0,62% a.a. <small>2.244 ctr</small> | hoje |
| **PETR4** | R$ 10.237.273.902 | 1,01% a.a. <small>273 ctr</small> | hoje |
| **VALE3** | R$ 9.479.949.829 | 0,04% a.a. <small>55 ctr</small> | 26/11 |
| **BBAS3** | R$ 7.709.636.270 | 0,65% a.a. <small>335 ctr</small> | 26/11 |
| **ITUB4** | R$ 7.345.450.766 | 0,08% a.a. <small>270 ctr</small> | hoje |
| **PETR3** | R$ 6.847.977.943 | 3,75% a.a. <small>39 ctr</small> | hoje |
| **BOVV11** | R$ 5.918.189.510 | 0,13% a.a. <small>36 ctr</small> | hoje |
| **BBSE3** | R$ 4.661.615.646 | 0,12% a.a. <small>379 ctr</small> | hoje |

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
| **ASAI3** <small>ação</small> | ASSAI | 1 | 91d | 250.000 |
| **PGMN3** <small>ação</small> | PAGUE MENOS | 2 | 122d | 250.000 |
| **SPXU11** <small>ETF/FII</small> | TRD SPX USD | 2 | 113d | 194.495 |
| **XINA11** <small>ETF/FII</small> | XPETFCHINA | 4 | 227d | 194.155 |
| **NVDC34** <small>BDR</small> | NVIDIA CORP | 5 | 72d | 178.200 |
| **COGN3** <small>ação</small> | COGNA ON | 2 | 84d | 170.000 |
| **PCAR3** <small>ação</small> | P.ACUCAR-CBD | 1 | 91d | 81.000 |
| **AMER3** <small>ação</small> | AMERICANAS | 3 | 37d | 65.000 |

<small>69 papéis em 121 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-11-30.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOZ26` | 5.550,100 | 1 | 245.949 |
| longo | `WDOF27` | 5.604,031 | 23 | 3.583.501 |

Entre os dois vão **22 dias úteis**, e o mercado cobra **+0,972%** para atravessar esse pedaço — **+0,0442% por dia útil**, ou **+11,71% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,69% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+1,77% ao ano**.

> [!warning] As duas curvas discordaram hoje
> O juro em dólar deduzido aqui (+1,77%) está longe do que a B3 publica no DDI (`DDIX27` +5,54% · `DDIZ27` +5,60% · `DDIF28` +5,70%). Alguma perna está com dado ruim; trate o carrego de hoje com desconfiança.

Repare no vencimento mais curto do cupom cambial, o `DDIZ26`: **-27,79% ao ano**, negativo. Juro negativo em dólar não existe. Ele fica assim porque é calculado contra a PTAX da véspera e carrega a defasagem dela.

A série inteira mostra a distorção se diluindo conforme o prazo cresce: **-27,8% → +0,8% → +3,0% → +3,8% → +4,3%**, até estabilizar nos vértices de um ano em diante. É o mesmo artefato explicado abaixo, impresso pela própria bolsa — e é a razão de este bloco medir o carrego entre dois vencimentos de dólar em vez de comparar futuro com PTAX.

### Por que a diferença entre o futuro e a PTAX engana

> [!note] Hoje não dá para medir esse pedaço
> PTAX é de 2026-12-01 e o boletim é de 2026-11-30. Comparar o ajuste de um dia com a PTAX de outro é exatamente o erro que esta seção existe para explicar, então o número não sai.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0442% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Aço laminado** | 2,71% | z 3,3 | internacional |
| **Milho** | 4,54% | z 3,3 | internacional |
| **Trigo** | 5,49% | z 3,0 | internacional |
| **Algodão** | 7,74% | z 4,8 | internacional |
| **Suíno (EUA)** | 13,94% | z 6,8 | internacional |
| **Juro EUA 2 anos** | 13 p.b. | z 2,5 | internacional |
| **Juro EUA 10 anos** | 13 p.b. | z 2,8 | internacional |
| **Juro EUA 30 anos** | 11 p.b. | z 2,8 | internacional |
| **CPER (Cobre)** | volume 0,47× a mediana | abaixo do normal | fluxo de ETF |
| **DBB (Metais industriais)** | volume 2,11× a mediana | acima do normal | fluxo de ETF |
| **BNO (Petróleo Brent)** | volume 0,49× a mediana | abaixo do normal | fluxo de ETF |
| **BEEF3 · aluguel** | 3,1% → 42,8% a.a. | 13,7× em 9 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 01/12 às 19:05 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 01/12 às 19:05 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 01/12 às 19:05 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 01/12 às 19:05 |
| Índices da B3 | B3 · acervo diário de índices | 01/12/2026 06:31 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 01/12 às 19:05 |
| O lado | medido sobre o painel do próprio site | 01/12 às 19:05 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

