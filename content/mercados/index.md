---
title: "🌍 Mercados"
date: 2026-12-04
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-03
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-04 · **Ibovespa (fechamento oficial)**: 2026-12-03 · **Dólar (PTAX)**: 2026-12-03 · **Curva de juros**: 2026-12-03 · **O lado (painel de vantagem)**: 2026-12-03
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1023 pregões (2022-10-27 a 2026-12-03), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | risco saindo · Ibovespa -1.11%, dólar +0.27%, juro +36 p.b. | FORA | 220 casos · subiu em 55,0% (± 3,4 p.p.) · p=0,138 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | acima da média de 21 dias · média de 21 abaixo da de 63 | FORA | 170 casos · subiu em 54,1% (± 3,8 p.p.) · p=0,283 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.092% no dia seguin | FORA | 126 casos · subiu em 46,8% (± 4,5 p.p.) · p=0,476 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje +36 p.b. | FORA | 126 casos · subiu em 43,7% (± 4,5 p.p.) · p=0,154 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 1.11% contra 1.01% típicos de 21 dias — dentro do normal | NÃO DÁ LADO · DIMENSIONA | razão 1.11 contra a mediana de 21 dias | nada a ajustar por volatilidade |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-03: **170.703** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 170.703 pts | -1,11% | -4,29% | 5,94% | 8,47% |
| Dólar (PTAX) 🟢 | R$ 5,6065 | 0,27% | 1,02% | 1,89% | 4,98% |
| DI 2030 🟢 | 14,245% | 36 p.b. | 44 p.b. | 106 p.b. | 105 p.b. |
| Dólar futuro (WDOF27) | 5.690,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-03); dólar pela PTAX do Banco Central em 2026-12-03, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-03

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,68% | 13,74% | 13,96% | 14,19% | 14,31% | **63 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 63 p.b. — 86 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟢 **risco saindo** em 2026-12-03
>
> Ibovespa -1,11% · dólar +0,27% · juro +36 p.b.
>
> Nos últimos 21 pregões, **10 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.357** | 72 | -0.408 | -0.126 ⚠️ |
| Ibovespa × juro | **-0.627** | 36 | -0.701 | -0.57 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (26 pregões): Ibovespa × dólar **-0.345** · Ibovespa × juro **-0.667**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🔴 | 3.659,20 US$/oz | -2,96% | -0,18% | -15,71% | -13,62% |
| Cobre 🔴 | 5,57 US$/lb | -0,83% | 2,00% | -1,04% | 6,32% |
| Petróleo Brent 🔴 | 91,15 US$/bbl | -1,93% | -4,71% | 49,79% | 47,16% |
| Dollar Index 🟢 | 105,20 pontos | 0,16% | 0,78% | 7,05% | 6,03% |
| Juro EUA 10 anos ⚪ | 5,08 % a.a. | 0 p.b. | 15 p.b. | 91 p.b. | 90 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Prata 🔴 | 43,44 US$/oz | -5,40% | 1,23% | -38,05% | -27,80% |
| Platina 🔴 | 1.308,40 US$/oz | -3,42% | 0,64% | -35,69% | -22,81% |
| Ouro 🔴 | 3.659,20 US$/oz | -2,96% | -0,18% | -15,71% | -13,62% |
| Paládio 🔴 | 935,00 US$/oz | -0,81% | 6,76% | -42,61% | -38,14% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Alumínio 🔴 | 2.848,75 US$/t | -2,89% | 0,78% | -1,98% | 1,88% |
| Cobre 🔴 | 5,57 US$/lb | -0,83% | 2,00% | -1,04% | 6,32% |
| Minério de ferro 🟢 | 92,58 US$/t | 0,69% | 2,06% | -13,58% | -13,01% |
| Aço laminado 🟢 | 1.417,00 US$/t | 0,28% | 1,00% | 51,55% | 56,06% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 91,15 US$/bbl | -1,93% | -4,71% | 49,79% | 47,16% |
| Óleo de aquecimento 🔴 | 3,53 US$/gal | -1,76% | -3,26% | 66,31% | 56,05% |
| Petróleo WTI 🔴 | 82,92 US$/bbl | -1,71% | 0,63% | 44,41% | 42,35% |
| Gasolina 🔴 | 2,47 US$/gal | -1,50% | 1,68% | 45,13% | 38,29% |
| Gás natural 🟢 | 3,67 US$/MMBtu | 0,30% | 8,48% | -0,43% | -19,76% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Trigo 🟢 | 587,00 ¢/bu | 4,54% | 4,73% | 15,78% | 9,46% |
| Milho 🟢 | 461,00 ¢/bu | 2,44% | 4,65% | 4,71% | 4,59% |
| Aveia 🟢 | 372,00 ¢/bu | 2,34% | 5,16% | 22,98% | 28,83% |
| Farelo de soja 🔴 | 350,80 US$/t | -2,01% | -3,78% | 19,12% | 17,64% |
| Óleo de soja 🔴 | 58,90 ¢/lb | -1,46% | 0,77% | 22,53% | 16,10% |
| Soja 🔴 | 1.253,25 ¢/bu | -0,69% | -0,61% | 21,62% | 15,27% |
| Arroz 🔴 | 18,65 US$/cwt | -0,37% | 0,48% | 94,37% | 83,83% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suco de laranja 🔴 | 132,00 ¢/lb | -2,51% | 7,89% | -35,67% | -13,78% |
| Algodão 🟢 | 88,63 ¢/lb | 2,45% | 8,14% | 37,90% | 38,79% |
| Açúcar 🔴 | 17,75 ¢/lb | -2,20% | -4,98% | 18,25% | 21,00% |
| Café arábica 🟢 | 275,35 ¢/lb | 1,85% | 0,97% | -21,05% | -30,48% |
| Cacau 🔴 | 5.246,00 US$/t | -1,47% | 3,39% | -13,50% | -7,12% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Bezerro (EUA) 🟢 | 327,58 ¢/lb | 0,67% | -0,15% | -6,47% | -2,41% |
| Boi gordo (EUA) 🟢 | 220,80 ¢/lb | 0,34% | -1,21% | -4,83% | -2,87% |
| Suíno (EUA) 🟢 | 53,00 ¢/lb | 0,24% | 0,52% | -37,72% | -35,60% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **03/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **04/12/2026 06:31** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| BDRX 🟢 | 28.592 | 1,14% | 0,75% | 28.024 | 28.632 |
| IMATBASICOS 🟢 | 6.026 | 0,30% | 0,33% | 5.977 | 6.062 |
| INDX 🟢 | 30.688 | 0,18% | 0,19% | 30.476 | 30.776 |
| AGFS 🔴 | 1.413 | -0,56% | -0,49% | 1.398 | 1.429 |
| IFIX 🔴 | 3.583 | -0,94% | -0,97% | 3.580 | 3.623 |
| ICONSUMO 🔴 | 2.771 | -0,96% | -0,96% | 2.749 | 2.829 |
| IGNM 🔴 | 4.500 | -0,97% | -0,97% | 4.482 | 4.574 |
| IBEP 🔴 | 1.695 | -0,99% | -0,99% | 1.688 | 1.720 |
| IEE 🔴 | 128.679 | -1,00% | -0,99% | 128.131 | 130.702 |
| IFIL 🔴 | 1.581 | -1,00% | -1,00% | 1.580 | 1.600 |
| MIDLARGE CAP 🔴 | 3.529 | -1,01% | -1,01% | 3.514 | 3.573 |
| IBRX50 🔴 | 28.837 | -1,07% | -1,07% | 28.716 | 29.226 |
| IGC 🔴 | 26.375 | -1,08% | -1,08% | 26.271 | 26.775 |
| IBRX100 🔴 | 71.821 | -1,08% | -1,08% | 71.519 | 72.821 |
| IBRASIL 🔴 | 6.673 | -1,10% | -1,10% | 6.645 | 6.767 |
| IBOVESPA 🔴 | 170.703 | -1,11% | -1,11% | 169.997 | 173.116 |
| IBLV 🔴 | 1.330 | -1,12% | -1,12% | 1.326 | 1.345 |
| IGC TRADE 🔴 | 7.579 | -1,13% | -1,13% | 7.549 | 7.692 |
| ITAG 🔴 | 36.757 | -1,15% | -1,14% | 36.612 | 37.303 |
| UTILITIES 🔴 | 18.690 | -1,17% | -1,17% | 18.622 | 19.025 |
| IBEW 🔴 | 1.444 | -1,30% | -1,30% | 1.440 | 1.463 |
| ISE 🔴 | 4.183 | -1,39% | -1,39% | 4.164 | 4.265 |
| IVBX2 🔴 | 18.301 | -1,42% | -1,42% | 18.237 | 18.670 |
| I DIVIDENDOS 🔴 | 11.933 | -1,53% | -1,52% | 11.908 | 12.146 |
| IDIVERSA B3 🔴 | 1.460 | -1,55% | -1,55% | 1.455 | 1.490 |
| ICO2 🔴 | 3.071 | -1,73% | -1,73% | 3.060 | 3.138 |
| IBOV SD TR 🔴 | 1.920 | -1,74% | -1,74% | 1.920 | 1.962 |
| SMALL CAP 🔴 | 2.113 | -1,90% | -1,86% | 2.103 | 2.167 |
| IBEE 🔴 | 4.811 | -1,92% | -1,98% | 4.811 | 4.914 |
| GPTW 🔴 | 1.301 | -1,96% | -1,96% | 1.293 | 1.335 |
| IMOBILIARIO 🔴 | 1.179 | -2,24% | -2,24% | 1.174 | 1.221 |
| IFINANCEIRO 🔴 | 17.304 | -2,29% | -2,29% | 17.257 | 17.715 |
| IBHB 🔴 | 1.751 | -2,72% | -2,72% | 1.732 | 1.820 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (02/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 17/11**. Oscilação do dia, aluguel, termo e opções: **BDI de 03/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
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
| **BOVA11** | R$ 23.225.129.278 | 0,55% a.a. <small>198 ctr</small> | hoje |
| **PETR4** | R$ 12.141.139.102 | 0,22% a.a. <small>52 ctr</small> | hoje |
| **VALE3** | R$ 9.391.748.548 | 0,04% a.a. <small>585 ctr</small> | hoje |
| **ITUB4** | R$ 7.778.789.447 | 0,07% a.a. <small>88 ctr</small> | hoje |
| **BBAS3** | R$ 6.984.302.000 | 0,46% a.a. <small>1.071 ctr</small> | hoje |
| **PETR3** | R$ 6.069.649.818 | 3,48% a.a. <small>645 ctr</small> | hoje |
| **BOVV11** | R$ 5.935.398.082 | 0,16% a.a. <small>53 ctr</small> | 01/12 |
| **BBSE3** | R$ 5.029.346.730 | 0,20% a.a. <small>689 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 47,48% a.a. | R$ 19.355.652 | subindo · 34,3% → 47,5% desde 17/11 |
| **CMIN3** | 40,38% a.a. | R$ 65.607.561 | caindo · 49,1% → 40,4% desde 17/11 |
| **BEEF3** | 38,81% a.a. | R$ 9.839.583 | subindo · 3,3% → 38,8% desde 17/11 |
| **INTB3** | 29,06% a.a. | R$ 6.014.892 | subindo · 27,3% → 29,1% desde 17/11 |
| **PCAR3** | 24,78% a.a. | R$ 1.935.264 | subindo · 4,5% → 24,8% desde 17/11 |
| **CSMG3** | 21,95% a.a. | R$ 36.933.467 | subindo · 0,5% → 21,9% desde 17/11 |
| **MBRF3** | 20,29% a.a. | R$ 743.958 | subindo · 16,5% → 20,3% desde 17/11 |
| **BRKM5** | 19,74% a.a. | R$ 5.994.083 | caindo · 23,8% → 19,7% desde 17/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **XINA11** <small>ETF/FII</small> | XPETFCHINA | 4 | 206d | 1.232.846 |
| **VVEO3** <small>ação</small> | VIVEO | 1 | 32d | 1.000.000 |
| **VAMO3** <small>ação</small> | VAMOS | 4 | 159d | 443.000 |
| **ASAI3** <small>ação</small> | ASSAI | 2 | 88d | 270.000 |
| **PETR4** <small>ação</small> | PETROBRAS | 8 | 51d | 259.419 |
| **CVCB3** <small>ação</small> | CVC BRASIL | 1 | 150d | 240.900 |
| **JALL3** <small>ação</small> | JALLESMACHAD | 1 | 32d | 229.100 |
| **RAIZ55** <small>outro</small> | RAIZEN | 1 | 90d | 200.200 |

<small>104 papéis em 192 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-03.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.682,433 | 20 | 3.059.502 |
| longo | `WDOG27` | 5.715,303 | 40 | 5.138 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,578%** para atravessar esse pedaço — **+0,0289% por dia útil**, ou **+7,54% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,67% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,70% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +5,01% · `DDIF28` +5,15% · `DDIJ28` +5,40%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **0,5 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

Repare no vencimento mais curto do cupom cambial, o `DDIF27`: **-6,75% ao ano**, negativo. Juro negativo em dólar não existe. Ele fica assim porque é calculado contra a PTAX da véspera e carrega a defasagem dela.

A série inteira mostra a distorção se diluindo conforme o prazo cresce: **-6,8% → -1,0% → +1,2% → +2,4% → +3,1%**, até estabilizar nos vértices de um ano em diante. É o mesmo artefato explicado abaixo, impresso pela própria bolsa — e é a razão de este bloco medir o carrego entre dois vencimentos de dólar em vez de comparar futuro com PTAX.

### Por que a diferença entre o futuro e a PTAX engana

| ajuste do `WDOF27` contra a PTAX | **+1,354%** |
|---|---|
| carrego de verdade, nos 20 dias úteis que faltam para o vencimento | +0,578% |
| **sobra, que não é carrego** | **+0,776%** |

A sobra não é o mercado apostando em alta do dólar. A PTAX é fixada por volta das 13h; o ajuste do futuro sai no fechamento. São cinco horas de pregão entre uma medida e outra, e tudo que o dólar andou nesse intervalo aparece como se fosse prêmio.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0289% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **PPLT (Platina)** | volume 2,10× a mediana | acima do normal | fluxo de ETF |
| **DBB (Metais industriais)** | volume 0,42× a mediana | abaixo do normal | fluxo de ETF |
| **WEAT (Trigo)** | volume 0,43× a mediana | abaixo do normal | fluxo de ETF |
| **BEEF3 · aluguel** | 3,3% → 38,8% a.a. | 11,7× em 12 pregões | custo de ficar vendido |
| **PCAR3 · aluguel** | 4,5% → 24,8% a.a. | 5,5× em 12 pregões | custo de ficar vendido |
| **CSMG3 · aluguel** | 0,5% → 21,9% a.a. | 48,8× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 04/12 às 06:32 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 04/12 às 06:32 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 04/12 às 06:32 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 04/12 às 06:32 |
| Índices da B3 | B3 · acervo diário de índices | 04/12/2026 06:31 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 04/12 às 06:32 |
| O lado | medido sobre o painel do próprio site | 04/12 às 06:32 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

