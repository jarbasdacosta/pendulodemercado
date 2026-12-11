---
title: "🌍 Mercados"
date: 2026-12-11
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-10
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-11 · **Ibovespa (fechamento oficial)**: 2026-12-10 · **Dólar (PTAX)**: 2026-12-10 · **Curva de juros**: 2026-12-10 · **O lado (painel de vantagem)**: 2026-12-10
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1023 pregões (2022-11-04 a 2026-12-10), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | risco saindo · Ibovespa -1.51%, dólar +0.86%, juro +3 p.b. | FORA | 222 casos · subiu em 55,0% (± 3,4 p.p.) · p=0,140 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | abaixo da média de 21 dias · média de 21 abaixo da de 63 | FORA | 219 casos · subiu em 50,7% (± 3,4 p.p.) · p=0,839 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.097% no dia seguin | FORA | 126 casos · subiu em 46,8% (± 4,5 p.p.) · p=0,476 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje +3 p.b. | FORA | 126 casos · subiu em 43,7% (± 4,5 p.p.) · p=0,154 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 1.51% contra 0.83% típicos de 21 dias — acima do normal | NÃO DÁ LADO · DIMENSIONA | razão 1.82 contra a mediana de 21 dias | ajustar o stop ao dia, não ao hábito |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-10: **165.566** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 165.566 pts | -1,51% | -7,17% | 2,76% | 2,99% |
| Dólar (PTAX) 🟢 | R$ 5,7344 | 0,86% | 3,32% | 4,22% | 6,17% |
| DI 2030 🟢 | 14,145% | 2 p.b. | 34 p.b. | 96 p.b. | 113 p.b. |
| Dólar futuro (WDOF27) | 5.802,00 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-10); dólar pela PTAX do Banco Central em 2026-12-10, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-10

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,74% | 13,82% | 14,03% | 14,26% | 14,41% | **67 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 67 p.b. — 90 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟢 **risco saindo** em 2026-12-10
>
> Ibovespa -1,51% · dólar +0,86% · juro +2 p.b.
>
> Nos últimos 21 pregões, **11 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.332** | 76 | -0.452 | -0.221 |
| Ibovespa × juro | **-0.656** | 32 | -0.731 | -0.6 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (31 pregões): Ibovespa × dólar **-0.347** · Ibovespa × juro **-0.668**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.755,10 US$/oz | 0,25% | 2,44% | -13,50% | -13,32% |
| Cobre 🟢 | 5,54 US$/lb | 1,22% | 1,46% | -1,56% | 4,82% |
| Petróleo Brent 🔴 | 83,64 US$/bbl | -7,25% | -12,57% | 37,45% | 41,96% |
| Dollar Index 🔴 | 105,14 pontos | -0,50% | 0,72% | 6,98% | 7,12% |
| Juro EUA 10 anos 🔴 | 4,93 % a.a. | -1 p.b. | 1 p.b. | 77 p.b. | 75 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Paládio 🟢 | 917,50 US$/oz | 1,87% | 4,76% | -43,68% | -43,59% |
| Prata 🟢 | 44,26 US$/oz | 0,82% | 3,14% | -36,89% | -29,40% |
| Platina 🔴 | 1.299,90 US$/oz | -0,25% | -0,02% | -36,11% | -30,49% |
| Ouro 🟢 | 3.755,10 US$/oz | 0,25% | 2,44% | -13,50% | -13,32% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aço laminado 🟢 | 1.470,00 US$/t | 3,67% | 4,78% | 57,22% | 62,07% |
| Alumínio 🔴 | 2.778,25 US$/t | -3,39% | -1,72% | -4,40% | 0,09% |
| Cobre 🟢 | 5,54 US$/lb | 1,22% | 1,46% | -1,56% | 4,82% |
| Minério de ferro 🔴 | 90,98 US$/t | -0,52% | 0,30% | -15,08% | -14,25% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 83,64 US$/bbl | -7,25% | -12,57% | 37,45% | 41,96% |
| Petróleo WTI 🔴 | 77,46 US$/bbl | -5,43% | -6,00% | 34,90% | 40,15% |
| Gasolina 🔴 | 2,40 US$/gal | -3,25% | -1,49% | 40,61% | 42,66% |
| Gás natural 🟢 | 4,08 US$/MMBtu | 2,72% | 20,66% | 10,74% | 5,04% |
| Óleo de aquecimento 🔴 | 3,30 US$/gal | -1,39% | -9,39% | 55,79% | 55,20% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Trigo 🟢 | 565,50 ¢/bu | 4,53% | 0,89% | 11,54% | 10,99% |
| Aveia 🟢 | 368,50 ¢/bu | 4,02% | 4,17% | 21,82% | 32,91% |
| Milho 🟢 | 448,00 ¢/bu | 3,76% | 1,70% | 1,76% | 2,63% |
| Farelo de soja 🔴 | 346,50 US$/t | -1,34% | -4,96% | 17,66% | 14,58% |
| Óleo de soja 🔴 | 57,42 ¢/lb | -1,26% | -1,76% | 19,45% | 18,73% |
| Arroz 🟢 | 18,44 US$/cwt | 0,82% | -0,62% | 92,24% | 89,18% |
| Soja 🔴 | 1.269,25 ¢/bu | -0,22% | 0,65% | 23,17% | 19,43% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suco de laranja 🔴 | 130,15 ¢/lb | -4,09% | 6,38% | -36,57% | -21,67% |
| Café arábica 🔴 | 272,15 ¢/lb | -2,65% | -0,20% | -21,96% | -28,25% |
| Cacau 🟢 | 5.257,00 US$/t | 2,14% | 3,61% | -13,32% | -12,35% |
| Açúcar 🟢 | 17,68 ¢/lb | 1,32% | -5,35% | 17,79% | 19,30% |
| Algodão 🔴 | 90,20 ¢/lb | -1,19% | 10,05% | 40,35% | 42,95% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Bezerro (EUA) 🟢 | 325,33 ¢/lb | 0,78% | -0,84% | -7,12% | -4,30% |
| Boi gordo (EUA) 🟢 | 218,00 ¢/lb | 0,38% | -2,46% | -6,03% | -5,56% |
| Suíno (EUA) 🟢 | 54,47 ¢/lb | 0,05% | 3,32% | -35,99% | -35,03% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **10/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **11/12/2026 02:15** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IFIL 🔴 | 1.551 | -0,83% | -0,83% | 1.551 | 1.564 |
| IFIX 🔴 | 3.514 | -0,85% | -0,85% | 3.514 | 3.544 |
| IBOV SD TR 🔴 | 1.859 | -0,91% | -0,85% | 1.849 | 1.875 |
| IBEE 🔴 | 4.752 | -0,94% | -0,86% | 4.717 | 4.796 |
| I DIVIDENDOS 🔴 | 11.602 | -1,16% | -1,16% | 11.543 | 11.738 |
| BDRX 🔴 | 27.546 | -1,20% | -1,40% | 27.517 | 28.237 |
| MIDLARGE CAP 🔴 | 3.437 | -1,35% | -1,35% | 3.422 | 3.484 |
| IBRX50 🔴 | 28.052 | -1,42% | -1,40% | 27.926 | 28.450 |
| ITAG 🔴 | 35.653 | -1,46% | -1,46% | 35.490 | 36.180 |
| IGC TRADE 🔴 | 7.350 | -1,47% | -1,47% | 7.317 | 7.460 |
| IBRX100 🔴 | 69.705 | -1,48% | -1,48% | 69.401 | 70.753 |
| IBRASIL 🔴 | 6.473 | -1,51% | -1,49% | 6.445 | 6.571 |
| IBOVESPA 🔴 | 165.566 | -1,51% | -1,51% | 164.871 | 168.111 |
| IGC 🔴 | 25.574 | -1,54% | -1,53% | 25.461 | 25.971 |
| UTILITIES 🔴 | 17.785 | -1,58% | -1,58% | 17.599 | 18.071 |
| IBLV 🔴 | 1.299 | -1,59% | -1,59% | 1.294 | 1.320 |
| IEE 🔴 | 122.353 | -1,59% | -1,58% | 121.277 | 124.331 |
| AGFS 🔴 | 1.331 | -1,63% | -1,55% | 1.320 | 1.352 |
| IBEW 🔴 | 1.399 | -1,76% | -1,76% | 1.394 | 1.424 |
| IBEP 🔴 | 1.629 | -1,81% | -1,81% | 1.622 | 1.659 |
| IGNM 🔴 | 4.339 | -1,85% | -1,85% | 4.322 | 4.421 |
| ISE 🔴 | 3.994 | -1,92% | -1,92% | 3.964 | 4.072 |
| INDX 🔴 | 29.875 | -1,95% | -1,94% | 29.875 | 30.465 |
| IFINANCEIRO 🔴 | 16.496 | -1,96% | -1,94% | 16.382 | 16.823 |
| IVBX2 🔴 | 17.547 | -1,99% | -1,98% | 17.441 | 17.903 |
| IDIVERSA B3 🔴 | 1.400 | -2,03% | -1,96% | 1.393 | 1.428 |
| ICONSUMO 🔴 | 2.628 | -2,09% | -2,09% | 2.597 | 2.684 |
| ICO2 🔴 | 2.955 | -2,18% | -2,15% | 2.940 | 3.020 |
| IMATBASICOS 🔴 | 5.808 | -2,19% | -2,17% | 5.808 | 5.937 |
| IMOBILIARIO 🔴 | 1.122 | -2,26% | -2,26% | 1.106 | 1.148 |
| GPTW 🔴 | 1.229 | -2,38% | -2,38% | 1.221 | 1.259 |
| SMALL CAP 🔴 | 1.991 | -2,55% | -2,50% | 1.973 | 2.042 |
| IBHB 🔴 | 1.620 | -3,51% | -3,46% | 1.606 | 1.679 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (09/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 10/12**. Oscilação do dia, aluguel e termo: **BDI de 10/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
>
> Entram no ranking os 447 papéis com volume mediano acima de R$ 1.000.000 por dia (ação 201 · ETF/FII 160 · BDR 70 · unit 8 · outro 8).

> [!warning] 1 papéis líquidos ficaram de fora dos rankings de período
>
> **M1RN34** tiveram desdobramento ou grupamento que a nossa série ainda não absorveu. A variação deles no período seria inventada, não medida.
>
> A barreira poupou 45 suspeitas que caíram no pregão de 26/10 — queda de 50% num dia de circuit breaker é indistinguível de um desdobramento 1:2 para quem só olha a razão — e 96 em que o preço voltou depois, o que desdobramento não faz.

### Maiores altas e baixas · ações e units

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 09/12 · 185 papéis | **MBRF3** +5,0% · **AZUL3** +4,7% · **TUPY3** +2,0% | **AZEV3** -13,9% · **CSNA3** -8,5% · **ONCO3** -8,3% |
| mês | 10/11 · 185 papéis | **HAPV3** +56,2% · **PCAR3** +54,3% · **ARML3** +40,6% | **ONCO3** -55,1% · **PMAM3** -48,0% · **BRKM5** -38,4% |
| ano ⚠️ | 01/01 · 179 papéis | **AZEV3** +105,0% · **TASA4** +101,2% · **JSLG3** +97,0% | **AZEV4** -85,2% · **ONCO3** -83,8% · **BHIA3** -81,0% |
| 360 dias ⚠️ | 15/12/2025 · 177 papéis | **AZEV3** +105,0% · **TASA4** +97,8% · **CBAV3** +77,7% | **AZEV4** -86,5% · **BHIA3** -80,3% · **ONCO3** -78,8% |

### BDRs — separados de propósito

A variação de um BDR é a empresa lá fora multiplicada pelo dólar. É informação boa e responde outra pergunta: misturá-la com ação brasileira faria o ranking da B3 falar sobre Nasdaq.

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 09/12 · 69 papéis | **AVGO34** +6,1% · **JBSS32** +3,2% · **F1TN34** +3,1% | **CATP34** -7,4% · **BSLV39** -6,8% · **A1MT34** -6,5% |
| mês | 10/11 · 68 papéis | **F1TN34** +50,0% · **P2AN34** +41,1% · **Z2SC34** +38,8% | **M2ST34** -44,9% · **IBIT39** -33,4% · **NVDC34** -24,1% |
| ano ⚠️ | 01/01 · 64 papéis | **D1EL34** +175,6% · **P2AN34** +156,7% · **MUTC34** +155,7% | **M2ST34** -56,9% · **C2OI34** -54,0% · **STOC34** -51,7% |
| 360 dias ⚠️ | 15/12/2025 · 64 papéis | **MUTC34** +218,9% · **D1EL34** +172,8% · **P2AN34** +160,8% | **M2ST34** -57,9% · **C2OI34** -56,2% · **STOC34** -51,7% |

### ETFs e FIIs

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 09/12 · 135 papéis | **USDB11** +1,7% · **DOLX11** +1,7% · **LVBI11** +1,4% | **XBCI11** -5,6% · **BITH11** -4,3% · **HODL11** -4,2% |
| mês | 10/11 · 135 papéis | **HIGH11** +5,8% · **USDB11** +3,8% · **DOLX11** +3,5% | **XBCI11** -49,8% · **COIN11** -34,0% · **HODL11** -33,6% |
| ano ⚠️ | 01/01 · 127 papéis | **CHIP11** +19,5% · **VXXV11** +14,6% · **ISEN11** +12,8% | **TGAR11** -68,5% · **COIN11** -55,8% · **TRXF11** -49,0% |
| 360 dias ⚠️ | 15/12/2025 · 124 papéis | **CHIP11** +24,5% · **VXXV11** +20,8% · **UTEC11** +15,2% | **TGAR11** -66,5% · **COIN11** -55,5% · **TRXF11** -49,5% |

<small>⚠️ marca a janela que atravessa 26/10, o pregão do circuit breaker: dos dois lados dessa data o mercado não é o mesmo, e a variação acumulada mistura os dois.</small>

### Para onde foi o dinheiro no dia

| por volume financeiro | por número de negócios |
|---|---|
| **PETR4** <small>ação</small> R$ 1.586.690.925 | **INBR34** <small>BDR</small> 58.362 negócios |
| **VALE3** <small>ação</small> R$ 1.005.917.946 | **BBAS3** <small>ação</small> 50.144 negócios |
| **BBAS3** <small>ação</small> R$ 907.690.965 | **MXRF11** <small>ETF/FII</small> 47.255 negócios |
| **BPAC11** <small>unit</small> R$ 869.903.000 | **JBSS32** <small>BDR</small> 44.695 negócios |
| **BOVA11** <small>ETF/FII</small> R$ 747.598.190 | **CSAN3** <small>ação</small> 42.551 negócios |
| **ABEV3** <small>ação</small> R$ 683.837.578 | **B3SA3** <small>ação</small> 41.552 negócios |

<small>Aqui entra toda classe de ativo. Dinheiro negociado em BDR é fluxo real da B3: escondê-lo seria mentir sobre para onde o dinheiro foi, ainda que o papel acompanhe uma empresa de fora.</small>

### Aluguel: o custo de ficar vendido

| papel | posição em aberto | taxa do tomador | de quando |
|---|---|---|---|
| **BOVA11** | R$ 24.764.007.477 | 0,22% a.a. <small>193 ctr</small> | hoje |
| **PETR4** | R$ 13.744.775.180 | 0,74% a.a. <small>267 ctr</small> | hoje |
| **VALE3** | R$ 9.978.327.256 | 0,03% a.a. <small>874 ctr</small> | 09/12 |
| **ITUB4** | R$ 8.114.067.910 | 0,06% a.a. <small>177 ctr</small> | hoje |
| **BBAS3** | R$ 6.977.036.487 | 0,43% a.a. <small>1.798 ctr</small> | hoje |
| **PETR3** | R$ 5.537.102.922 | 4,13% a.a. <small>104 ctr</small> | hoje |
| **BOVV11** | R$ 5.156.026.334 | 0,15% a.a. <small>25 ctr</small> | hoje |
| **BBSE3** | R$ 4.939.855.265 | 0,14% a.a. <small>1.332 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 42,99% a.a. | R$ 8.785.459 | caindo · 48,5% → 43,0% desde 25/11 |
| **CMIN3** | 39,71% a.a. | R$ 7.321.220 | caindo · 47,2% → 39,7% desde 25/11 |
| **BEEF3** | 35,10% a.a. | R$ 22.983.688 | caindo · 41,3% → 35,1% desde 25/11 |
| **NATU3** | 24,71% a.a. | R$ 7.039.251 | subindo · 2,4% → 24,7% desde 25/11 |
| **INTB3** | 24,37% a.a. | R$ 3.883.600 | caindo · 30,3% → 24,4% desde 25/11 |
| **PCAR3** | 20,99% a.a. | R$ 6.030.238 | caindo · 25,0% → 21,0% desde 25/11 |
| **CSMG3** | 20,67% a.a. | R$ 189.510.973 | subindo · 2,3% → 20,7% desde 25/11 |
| **MBRF3** | 17,30% a.a. | R$ 48.592.448 | caindo · 22,8% → 17,3% desde 25/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **RAIZ55** <small>outro</small> | RAIZEN | 1 | 62d | 2.000.000 |
| **QUAL3** <small>ação</small> | QUALICORP | 1 | 180d | 1.000.000 |
| **VVEO3** <small>ação</small> | VIVEO | 3 | 80d | 612.000 |
| **ASAI3** <small>ação</small> | ASSAI | 1 | 90d | 500.000 |
| **PGMN3** <small>ação</small> | PAGUE MENOS | 2 | 183d | 400.500 |
| **ITSA4** <small>ação</small> | ITAUSA | 5 | 161d | 197.000 |
| **JALL3** <small>ação</small> | JALLESMACHAD | 2 | 60d | 188.700 |
| **SMTO3** <small>ação</small> | SAO MARTINHO | 1 | 62d | 188.200 |

<small>91 papéis em 158 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-10.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.790,228 | 15 | 2.986.336 |
| longo | `WDOG27` | 5.824,335 | 35 | 4.517 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,589%** para atravessar esse pedaço — **+0,0295% por dia útil**, ou **+7,68% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,67% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,56% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +4,58% · `DDIF28` +4,76% · `DDIJ28` +5,08%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **0,7 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

Repare no vencimento mais curto do cupom cambial, o `DDIF27`: **-15,28% ao ano**, negativo. Juro negativo em dólar não existe. Ele fica assim porque é calculado contra a PTAX da véspera e carrega a defasagem dela.

A série inteira mostra a distorção se diluindo conforme o prazo cresce: **-15,3% → -4,3% → -0,8% → +1,0% → +2,1%**, até estabilizar nos vértices de um ano em diante. É o mesmo artefato explicado abaixo, impresso pela própria bolsa — e é a razão de este bloco medir o carrego entre dois vencimentos de dólar em vez de comparar futuro com PTAX.

### Por que a diferença entre o futuro e a PTAX engana

| ajuste do `WDOF27` contra a PTAX | **+0,974%** |
|---|---|
| carrego de verdade, nos 15 dias úteis que faltam para o vencimento | +0,442% |
| **sobra, que não é carrego** | **+0,532%** |

A sobra não é o mercado apostando em alta do dólar. A PTAX é fixada por volta das 13h; o ajuste do futuro sai no fechamento. São cinco horas de pregão entre uma medida e outra, e tudo que o dólar andou nesse intervalo aparece como se fosse prêmio.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0295% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Aço laminado** | 3,67% | z 4,4 | internacional |
| **Milho** | 3,76% | z 2,7 | internacional |
| **S&P 500** | -2,91% | z -3,0 | internacional |
| **Dow Jones** | -3,13% | z -3,5 | internacional |
| **USO (Petróleo WTI)** | volume 0,48× a mediana | abaixo do normal | fluxo de ETF |
| **UNG (Gás natural)** | volume 1,94× a mediana | acima do normal | fluxo de ETF |
| **VGK (Europa)** | volume 1,87× a mediana | acima do normal | fluxo de ETF |
| **UUP (Dólar)** | volume 2,44× a mediana | acima do normal | fluxo de ETF |
| **NATU3 · aluguel** | 2,4% → 24,7% a.a. | 10,4× em 12 pregões | custo de ficar vendido |
| **CSMG3 · aluguel** | 2,3% → 20,7% a.a. | 8,8× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 11/12 às 08:43 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 11/12 às 08:43 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 11/12 às 08:43 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 11/12 às 08:43 |
| Índices da B3 | B3 · acervo diário de índices | 11/12/2026 02:15 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 11/12 às 08:43 |
| O lado | medido sobre o painel do próprio site | 11/12 às 08:43 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

