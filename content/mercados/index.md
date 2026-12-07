---
title: "🌍 Mercados"
date: 2026-12-07
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-04
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-07 · **Ibovespa (fechamento oficial)**: 2026-12-04 · **Dólar (PTAX)**: 2026-12-07 · **Curva de juros**: 2026-12-04 · **O lado (painel de vantagem)**: 2026-12-04
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1021 pregões (2022-11-01 a 2026-12-04), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | bolsa cai e dólar sobe, juro em queda · Ibovespa -0.25%, dólar +1.55%, juro -8 p.b. | FORA | 88 casos · subiu em 48,9% (± 5,3 p.p.) · p=0,831 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | abaixo da média de 21 dias · média de 21 abaixo da de 63 | FORA | 219 casos · subiu em 50,7% (± 3,4 p.p.) · p=0,839 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.092% no dia seguin | FORA | 126 casos · subiu em 46,8% (± 4,5 p.p.) · p=0,476 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje -8 p.b. | FORA | 126 casos · subiu em 43,7% (± 4,5 p.p.) · p=0,154 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 0.25% contra 0.95% típicos de 21 dias — abaixo do normal | NÃO DÁ LADO · DIMENSIONA | razão 0.26 contra a mediana de 21 dias | dia parado costuma anteceder dia grande; não confundir calma com segurança |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-04: **170.284** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 170.284 pts | -0,25% | -4,52% | 5,68% | 7,65% |
| Dólar (PTAX) 🔴 | R$ 5,6706 | -0,40% | 2,17% | 3,06% | 4,55% |
| DI 2030 🔴 | 14,160% | -8 p.b. | 36 p.b. | 98 p.b. | 98 p.b. |
| Dólar futuro (WDOF27) | 5.730,00 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-04); dólar pela PTAX do Banco Central em 2026-12-07, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-04

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,76% | 13,83% | 14,06% | 14,32% | 14,45% | **69 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 69 p.b. — 92 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟡 **bolsa cai e dólar sobe, juro em queda** em 2026-12-04
>
> Ibovespa -0,25% · dólar +1,55% · juro -8 p.b.
>
> Nos últimos 21 pregões, **9 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.306** | 81 | -0.401 | -0.101 ⚠️ |
| Ibovespa × juro | **-0.621** | 39 | -0.698 | -0.52 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (27 pregões): Ibovespa × dólar **-0.341** · Ibovespa × juro **-0.666**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.805,20 US$/oz | 0,58% | 3,80% | -12,34% | -12,09% |
| Cobre 🔴 | 5,57 US$/lb | -0,05% | 2,07% | -0,98% | 5,52% |
| Petróleo Brent 🔴 | 89,45 US$/bbl | -2,38% | -6,49% | 47,00% | 46,35% |
| Dollar Index 🔴 | 104,65 pontos | -0,24% | 0,25% | 6,48% | 6,35% |
| Juro EUA 10 anos 🔴 | 5,00 % a.a. | -2 p.b. | 8 p.b. | 84 p.b. | 81 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.805,20 US$/oz | 0,58% | 3,80% | -12,34% | -12,09% |
| Prata 🔴 | 45,46 US$/oz | -0,50% | 5,91% | -35,19% | -25,92% |
| Platina 🟢 | 1.355,80 US$/oz | 0,35% | 4,28% | -33,36% | -22,84% |
| Paládio 🟢 | 956,50 US$/oz | 0,02% | 9,21% | -41,29% | -36,83% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Alumínio 🔴 | 2.779,00 US$/t | -5,13% | -1,69% | -4,38% | -0,32% |
| Aço laminado 🟢 | 1.458,00 US$/t | 2,82% | 3,92% | 55,94% | 60,75% |
| Minério de ferro 🔴 | 92,20 US$/t | -0,41% | 1,64% | -13,94% | -13,26% |
| Cobre 🔴 | 5,57 US$/lb | -0,05% | 2,07% | -0,98% | 5,52% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Óleo de aquecimento 🔴 | 3,36 US$/gal | -2,98% | -7,93% | 58,29% | 52,72% |
| Petróleo Brent 🔴 | 89,45 US$/bbl | -2,38% | -6,49% | 47,00% | 46,35% |
| Petróleo WTI 🔴 | 81,21 US$/bbl | -2,33% | -1,44% | 41,43% | 41,38% |
| Gás natural 🔴 | 3,50 US$/MMBtu | -2,23% | 3,58% | -4,94% | -14,81% |
| Gasolina 🔴 | 2,43 US$/gal | -1,49% | -0,26% | 42,36% | 38,57% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aveia 🟢 | 385,00 ¢/bu | 5,84% | 8,83% | 27,27% | 37,87% |
| Trigo 🟢 | 579,50 ¢/bu | 3,95% | 3,39% | 14,30% | 8,42% |
| Óleo de soja 🔴 | 57,34 ¢/lb | -3,29% | -1,90% | 19,28% | 15,30% |
| Milho 🟢 | 458,00 ¢/bu | 3,04% | 3,97% | 4,03% | 6,14% |
| Farelo de soja 🔴 | 353,00 US$/t | -0,79% | -3,18% | 19,86% | 17,43% |
| Arroz 🔴 | 18,68 US$/cwt | -0,61% | 0,67% | 94,74% | 89,50% |
| Soja 🔴 | 1.254,75 ¢/bu | -0,26% | -0,50% | 21,76% | 16,53% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Cacau 🟢 | 5.567,00 US$/t | 4,68% | 9,72% | -8,21% | -10,58% |
| Algodão 🟢 | 89,66 ¢/lb | 2,94% | 9,39% | 39,51% | 40,47% |
| Açúcar 🔴 | 17,60 ¢/lb | -2,65% | -5,78% | 17,26% | 16,56% |
| Café arábica 🔴 | 267,80 ¢/lb | -1,53% | -1,80% | -23,21% | -32,58% |
| Suco de laranja 🔴 | 129,85 ¢/lb | -1,33% | 6,13% | -36,72% | -20,41% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suíno (EUA) 🟢 | 59,20 ¢/lb | 9,33% | 12,28% | -30,43% | -28,95% |
| Boi gordo (EUA) 🟢 | 222,02 ¢/lb | 1,59% | -0,66% | -4,30% | -3,38% |
| Bezerro (EUA) 🟢 | 326,15 ¢/lb | 0,69% | -0,59% | -6,88% | -3,82% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **04/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **05/12/2026 02:15** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IMATBASICOS 🟢 | 6.060 | 0,56% | 0,56% | 6.014 | 6.090 |
| INDX 🟢 | 30.847 | 0,52% | 0,51% | 30.688 | 30.941 |
| IFIL 🟢 | 1.585 | 0,25% | 0,25% | 1.581 | 1.588 |
| IFIX 🟢 | 3.591 | 0,22% | 0,22% | 3.583 | 3.597 |
| AGFS ⚪ | 1.413 | 0,00% | 0,00% | 1.410 | 1.425 |
| IBEE 🔴 | 4.807 | -0,08% | -0,08% | 4.799 | 4.845 |
| IBRX50 🔴 | 28.796 | -0,14% | -0,14% | 28.774 | 29.047 |
| MIDLARGE CAP 🔴 | 3.523 | -0,17% | -0,17% | 3.521 | 3.553 |
| IBRX100 🔴 | 71.673 | -0,21% | -0,20% | 71.614 | 72.333 |
| IBRASIL 🔴 | 6.659 | -0,21% | -0,21% | 6.654 | 6.721 |
| IBOVESPA 🔴 | 170.284 | -0,25% | -0,24% | 170.157 | 171.915 |
| ITAG 🔴 | 36.665 | -0,25% | -0,25% | 36.640 | 37.030 |
| IGC TRADE 🔴 | 7.560 | -0,25% | -0,24% | 7.555 | 7.634 |
| IGC 🔴 | 26.297 | -0,30% | -0,29% | 26.282 | 26.572 |
| IBLV 🔴 | 1.326 | -0,30% | -0,30% | 1.326 | 1.339 |
| IBEP 🔴 | 1.689 | -0,35% | -0,35% | 1.688 | 1.709 |
| ICONSUMO 🔴 | 2.761 | -0,36% | -0,36% | 2.755 | 2.802 |
| IBEW 🔴 | 1.438 | -0,42% | -0,42% | 1.438 | 1.455 |
| I DIVIDENDOS 🔴 | 11.877 | -0,47% | -0,47% | 11.870 | 12.000 |
| IGNM 🔴 | 4.478 | -0,49% | -0,49% | 4.477 | 4.537 |
| GPTW 🔴 | 1.294 | -0,54% | -0,54% | 1.290 | 1.314 |
| IDIVERSA B3 🔴 | 1.452 | -0,55% | -0,55% | 1.450 | 1.472 |
| SMALL CAP 🔴 | 2.101 | -0,57% | -0,57% | 2.096 | 2.133 |
| IVBX2 🔴 | 18.196 | -0,57% | -0,56% | 18.181 | 18.460 |
| IBHB 🔴 | 1.738 | -0,74% | -0,74% | 1.734 | 1.777 |
| ISE 🔴 | 4.150 | -0,79% | -0,77% | 4.145 | 4.216 |
| ICO2 🔴 | 3.045 | -0,85% | -0,85% | 3.041 | 3.101 |
| IBOV SD TR 🔴 | 1.900 | -1,04% | -1,04% | 1.899 | 1.928 |
| UTILITIES 🔴 | 18.489 | -1,08% | -1,08% | 18.489 | 18.810 |
| IMOBILIARIO 🔴 | 1.166 | -1,10% | -1,10% | 1.164 | 1.193 |
| IFINANCEIRO 🔴 | 17.089 | -1,24% | -1,24% | 17.071 | 17.485 |
| IEE 🔴 | 126.753 | -1,50% | -1,50% | 126.653 | 129.272 |
| BDRX 🔴 | 28.101 | -1,72% | -1,58% | 28.014 | 28.719 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (03/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 04/12**. Oscilação do dia, aluguel, termo e opções: **BDI de 04/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
>
> Entram no ranking os 453 papéis com volume mediano acima de R$ 1.000.000 por dia (ação 202 · ETF/FII 162 · BDR 71 · outro 10 · unit 8).

> [!warning] 2 papéis líquidos ficaram de fora dos rankings de período
>
> **AZUL53**, **M1RN34** tiveram desdobramento ou grupamento que a nossa série ainda não absorveu. A variação deles no período seria inventada, não medida.
>
> A barreira poupou 45 suspeitas que caíram no pregão de 26/10 — queda de 50% num dia de circuit breaker é indistinguível de um desdobramento 1:2 para quem só olha a razão — e 96 em que o preço voltou depois, o que desdobramento não faz.

### Maiores altas e baixas · ações e units

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 03/12 · 209 papéis | **AZEV3** +8,0% · **AZUL3** +5,6% · **SYNE3** +4,9% | **DASA3** -9,2% · **POMO4** -7,3% · **OBTC3** -6,4% |
| mês | 04/11 · 209 papéis | **HAPV3** +80,8% · **MGLU3** +80,4% · **PCAR3** +60,9% | **PMAM3** -46,4% · **BRKM5** -33,8% · **OBTC3** -33,0% |
| ano ⚠️ | 01/01 · 203 papéis | **AZEV3** +124,6% · **TASA4** +117,7% · **JSLG3** +110,3% | **AZEV4** -86,0% · **ONCO3** -79,7% · **BHIA3** -79,4% |
| 360 dias ⚠️ | 09/12/2025 · 201 papéis | **AZEV3** +124,6% · **TASA4** +120,6% · **CBAV3** +83,3% | **AZEV4** -87,2% · **BHIA3** -80,0% · **BRKM5** -74,5% |

### BDRs — separados de propósito

A variação de um BDR é a empresa lá fora multiplicada pelo dólar. É informação boa e responde outra pergunta: misturá-la com ação brasileira faria o ranking da B3 falar sobre Nasdaq.

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 03/12 · 71 papéis | **F1TN34** +8,4% · **M1RN34** +4,6% · **JBSS32** +4,0% | **M2ST34** -9,7% · **ORCL34** -8,9% · **AVGO34** -8,5% |
| mês | 04/11 · 70 papéis | **N2ET34** +49,4% · **F1TN34** +44,3% · **P2AN34** +39,2% | **M2ST34** -53,3% · **C2OI34** -38,3% · **IBIT39** -37,1% |
| ano ⚠️ | 01/01 · 66 papéis | **D1EL34** +189,1% · **O1KT34** +171,4% · **P2AN34** +162,5% | **C2OI34** -59,6% · **M2ST34** -57,8% · **STOC34** -50,3% |
| 360 dias ⚠️ | 09/12/2025 · 66 papéis | **MUTC34** +201,5% · **O1KT34** +174,5% · **D1EL34** +170,2% | **C2OI34** -65,8% · **M2ST34** -64,5% · **ORCL34** -54,1% |

### ETFs e FIIs

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 03/12 · 156 papéis | **KORE11** +3,0% · **PFIN11** +2,7% · **HSLG11** +1,9% | **XBCI11** -11,7% · **SOLH11** -7,9% · **HASH11** -6,8% |
| mês | 04/11 · 156 papéis | **HIGH11** +17,4% · **LVBI11** +10,5% · **SMAC11** +9,8% | **XBCI11** -52,2% · **COIN11** -36,4% · **HASH11** -36,3% |
| ano ⚠️ | 01/01 · 146 papéis | **CHIP11** +25,6% · **UTEC11** +15,1% · **SPBZ11** +14,8% | **TGAR11** -68,0% · **COIN11** -55,3% · **SOLH11** -47,7% |
| 360 dias ⚠️ | 09/12/2025 · 142 papéis | **CHIP11** +24,6% · **VXXV11** +20,8% · **SPGM11** +17,4% | **TGAR11** -65,4% · **COIN11** -58,2% · **SOLH11** -52,9% |

<small>⚠️ marca a janela que atravessa 26/10, o pregão do circuit breaker: dos dois lados dessa data o mercado não é o mesmo, e a variação acumulada mistura os dois.</small>

### Para onde foi o dinheiro no dia

| por volume financeiro | por número de negócios |
|---|---|
| **PETR4** <small>ação</small> R$ 2.356.948.386 | **BBAS3** <small>ação</small> 39.850 negócios |
| **EMBJ3** <small>ação</small> R$ 786.544.611 | **MXRF11** <small>ETF/FII</small> 39.358 negócios |
| **BPAC11** <small>unit</small> R$ 721.508.994 | **SMAL11** <small>ETF/FII</small> 38.704 negócios |
| **BOVA11** <small>ETF/FII</small> R$ 712.756.449 | **MGLU3** <small>ação</small> 37.658 negócios |
| **VALE3** <small>ação</small> R$ 709.365.703 | **PETR4** <small>ação</small> 34.046 negócios |
| **B3SA3** <small>ação</small> R$ 583.422.019 | **BPAC11** <small>unit</small> 34.016 negócios |

<small>Aqui entra toda classe de ativo. Dinheiro negociado em BDR é fluxo real da B3: escondê-lo seria mentir sobre para onde o dinheiro foi, ainda que o papel acompanhe uma empresa de fora.</small>

### Aluguel: o custo de ficar vendido

| papel | posição em aberto | taxa do tomador | de quando |
|---|---|---|---|
| **BOVA11** | R$ 22.978.507.957 | 0,42% a.a. <small>82 ctr</small> | hoje |
| **PETR4** | R$ 12.864.146.293 | 0,22% a.a. <small>52 ctr</small> | 03/12 |
| **VALE3** | R$ 9.395.858.876 | 0,04% a.a. <small>712 ctr</small> | hoje |
| **ITUB4** | R$ 7.689.007.895 | 0,07% a.a. <small>87 ctr</small> | hoje |
| **BBAS3** | R$ 7.120.195.170 | 0,45% a.a. <small>1.716 ctr</small> | hoje |
| **BOVV11** | R$ 5.906.026.809 | 0,16% a.a. <small>53 ctr</small> | 01/12 |
| **PETR3** | R$ 5.725.537.230 | 3,33% a.a. <small>742 ctr</small> | hoje |
| **BBSE3** | R$ 5.015.084.826 | 0,20% a.a. <small>629 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 46,80% a.a. | R$ 9.411.211 | subindo · 33,5% → 46,8% desde 18/11 |
| **BHIA3** | 40,34% a.a. | R$ 1.033.984 | caindo · 41,0% → 40,3% desde 18/11 |
| **CMIN3** | 39,74% a.a. | R$ 11.870.621 | caindo · 48,7% → 39,7% desde 18/11 |
| **BEEF3** | 37,93% a.a. | R$ 20.590.339 | subindo · 14,8% → 37,9% desde 18/11 |
| **INTB3** | 27,21% a.a. | R$ 746.607 | caindo · 29,8% → 27,2% desde 18/11 |
| **CSMG3** | 22,01% a.a. | R$ 75.634.436 | subindo · 0,5% → 22,0% desde 18/11 |
| **MBRF3** | 19,95% a.a. | R$ 86.864.842 | subindo · 16,2% → 19,9% desde 18/11 |
| **YDUQ3** | 16,13% a.a. | R$ 12.112.302 | caindo · 21,5% → 16,1% desde 18/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **PGMN3** <small>ação</small> | PAGUE MENOS | 3 | 102d | 821.000 |
| **JHSF3** <small>ação</small> | JHSF PART | 1 | 180d | 812.400 |
| **USIM5** <small>ação</small> | USIMINAS | 1 | 90d | 700.000 |
| **QUAL3** <small>ação</small> | QUALICORP | 1 | 180d | 500.000 |
| **NATU3** <small>ação</small> | NATURA | 6 | 40d | 326.200 |
| **XINA11** <small>ETF/FII</small> | XPETFCHINA | 5 | 89d | 258.202 |
| **ASAI3** <small>ação</small> | ASSAI | 1 | 90d | 250.000 |
| **BRAV3** <small>ação</small> | BRAVA | 4 | 39d | 227.500 |

<small>60 papéis em 113 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-04.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.718,422 | 19 | 2.769.328 |
| longo | `WDOG27` | 5.751,616 | 39 | 3.025 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,580%** para atravessar esse pedaço — **+0,0290% por dia útil**, ou **+7,57% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,68% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,68% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +4,55% · `DDIF28` +4,72% · `DDIJ28` +5,04%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **0,9 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

Repare no vencimento mais curto do cupom cambial, o `DDIF27`: **-11,68% ao ano**, negativo. Juro negativo em dólar não existe. Ele fica assim porque é calculado contra a PTAX da véspera e carrega a defasagem dela.

A série inteira mostra a distorção se diluindo conforme o prazo cresce: **-11,7% → -3,5% → -0,5% → +1,1% → +2,1%**, até estabilizar nos vértices de um ano em diante. É o mesmo artefato explicado abaixo, impresso pela própria bolsa — e é a razão de este bloco medir o carrego entre dois vencimentos de dólar em vez de comparar futuro com PTAX.

### Por que a diferença entre o futuro e a PTAX engana

> [!note] Hoje não dá para medir esse pedaço
> PTAX é de 2026-12-07 e o boletim é de 2026-12-04. Comparar o ajuste de um dia com a PTAX de outro é exatamente o erro que esta seção existe para explicar, então o número não sai.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0290% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Alumínio** | -5,13% | z -2,8 | internacional |
| **Aço laminado** | 2,82% | z 3,4 | internacional |
| **Suíno (EUA)** | 9,33% | z 4,7 | internacional |
| **DBB (Metais industriais)** | volume 2,97× a mediana | acima do normal | fluxo de ETF |
| **DBA (Agrícolas)** | volume 0,49× a mediana | abaixo do normal | fluxo de ETF |
| **SOYB (Soja)** | volume 3,42× a mediana | acima do normal | fluxo de ETF |
| **VGK (Europa)** | volume 2,97× a mediana | acima do normal | fluxo de ETF |
| **BEEF3 · aluguel** | 14,8% → 37,9% a.a. | 2,6× em 12 pregões | custo de ficar vendido |
| **CSMG3 · aluguel** | 0,5% → 22,0% a.a. | 48,9× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 07/12 às 19:07 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 07/12 às 19:07 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 07/12 às 19:07 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 07/12 às 19:07 |
| Índices da B3 | B3 · acervo diário de índices | 05/12/2026 02:15 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 07/12 às 19:07 |
| O lado | medido sobre o painel do próprio site | 07/12 às 19:07 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

