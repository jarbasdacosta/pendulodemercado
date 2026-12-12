---
title: "🌍 Mercados"
date: 2026-12-12
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-11
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-11 · **Ibovespa (fechamento oficial)**: 2026-12-11 · **Dólar (PTAX)**: 2026-12-11 · **Curva de juros**: 2026-12-11 · **O lado (painel de vantagem)**: 2026-12-11
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1024 pregões (2022-11-04 a 2026-12-11), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | bolsa cai e dólar sobe, juro em queda · Ibovespa -0.24%, dólar +0.11%, juro -12 p.b. | FORA | 89 casos · subiu em 48,3% (± 5,3 p.p.) · p=0,750 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | abaixo da média de 21 dias · média de 21 abaixo da de 63 | FORA | 220 casos · subiu em 50,5% (± 3,4 p.p.) · p=0,893 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.1% no dia seguinte | FORA | 126 casos · subiu em 47,6% (± 4,5 p.p.) · p=0,593 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje -12 p.b. | FORA | 126 casos · subiu em 44,4% (± 4,5 p.p.) · p=0,212 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 0.24% contra 0.83% típicos de 21 dias — abaixo do normal | NÃO DÁ LADO · DIMENSIONA | razão 0.28 contra a mediana de 21 dias | dia parado costuma anteceder dia grande; não confundir calma com segurança |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-11: **165.174** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 165.174 pts | -0,24% | -7,39% | 2,51% | 1,66% |
| Dólar (PTAX) 🟢 | R$ 5,7407 | 0,11% | 3,43% | 4,33% | 6,45% |
| DI 2030 🔴 | 14,030% | -12 p.b. | 23 p.b. | 85 p.b. | 105 p.b. |
| Dólar futuro (WDOF27) | 5.763,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-11); dólar pela PTAX do Banco Central em 2026-12-11, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-11

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,69% | 13,74% | 13,96% | 14,20% | 14,35% | **66 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 66 p.b. — 89 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟡 **bolsa cai e dólar sobe, juro em queda** em 2026-12-11
>
> Ibovespa -0,24% · dólar +0,11% · juro -12 p.b.
>
> Nos últimos 21 pregões, **10 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.318** | 78 | -0.448 | -0.202 |
| Ibovespa × juro | **-0.689** | 26 | -0.733 | -0.618 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (32 pregões): Ibovespa × dólar **-0.347** · Ibovespa × juro **-0.666**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🔴 | 3.743,70 US$/oz | -0,06% | 2,13% | -13,76% | -13,59% |
| Cobre 🔴 | 5,39 US$/lb | -1,57% | -1,34% | -4,28% | 1,93% |
| Petróleo Brent 🔴 | 84,77 US$/bbl | -6,00% | -11,38% | 39,31% | 43,87% |
| Dollar Index 🔴 | 105,51 pontos | -0,15% | 1,07% | 7,36% | 7,50% |
| Juro EUA 10 anos 🔴 | 4,88 % a.a. | -5 p.b. | -4 p.b. | 72 p.b. | 73 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Prata 🔴 | 43,29 US$/oz | -1,39% | 0,87% | -38,27% | -30,95% |
| Platina 🔴 | 1.288,20 US$/oz | -1,15% | -0,92% | -36,68% | -31,12% |
| Paládio 🔴 | 898,80 US$/oz | -0,21% | 2,63% | -44,83% | -44,74% |
| Ouro 🔴 | 3.743,70 US$/oz | -0,06% | 2,13% | -13,76% | -13,59% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Cobre 🔴 | 5,39 US$/lb | -1,57% | -1,34% | -4,28% | 1,93% |
| Alumínio 🟢 | 2.901,00 US$/t | 0,88% | 2,63% | -0,18% | 4,51% |
| Minério de ferro 🔴 | 90,39 US$/t | -0,65% | -0,35% | -15,63% | -15,02% |
| Aço laminado ⚪ | 1.418,00 US$/t | 0,00% | 1,07% | 51,66% | 56,34% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 84,77 US$/bbl | -6,00% | -11,38% | 39,31% | 43,87% |
| Petróleo WTI 🔴 | 77,20 US$/bbl | -5,75% | -6,31% | 34,45% | 39,68% |
| Gasolina 🔴 | 2,36 US$/gal | -4,93% | -3,20% | 38,17% | 40,18% |
| Óleo de aquecimento 🔴 | 3,22 US$/gal | -3,90% | -11,70% | 51,81% | 51,24% |
| Gás natural 🔴 | 3,97 US$/MMBtu | -0,08% | 17,38% | 7,73% | 2,19% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Óleo de soja 🔴 | 56,52 ¢/lb | -2,80% | -3,30% | 17,58% | 16,87% |
| Trigo 🔴 | 534,75 ¢/bu | -1,16% | -4,59% | 5,47% | 4,96% |
| Aveia 🔴 | 350,25 ¢/bu | -1,13% | -0,99% | 15,79% | 26,33% |
| Milho 🔴 | 427,25 ¢/bu | -1,04% | -3,01% | -2,95% | -2,12% |
| Soja 🔴 | 1.264,25 ¢/bu | -0,61% | 0,26% | 22,68% | 18,96% |
| Arroz 🟢 | 18,51 US$/cwt | 0,35% | -0,27% | 92,91% | 94,94% |
| Farelo de soja 🟢 | 351,30 US$/t | 0,03% | -3,65% | 19,29% | 16,17% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suco de laranja 🔴 | 127,25 ¢/lb | -2,23% | 4,00% | -37,99% | -24,26% |
| Algodão 🟢 | 92,39 ¢/lb | 1,20% | 12,73% | 43,75% | 46,42% |
| Café arábica 🔴 | 277,20 ¢/lb | -0,84% | 1,65% | -20,52% | -26,92% |
| Cacau 🔴 | 5.109,00 US$/t | -0,74% | 0,69% | -15,76% | -14,82% |
| Açúcar 🟢 | 17,57 ¢/lb | 0,69% | -5,94% | 17,06% | 18,56% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Bezerro (EUA) 🔴 | 320,98 ¢/lb | -1,34% | -2,16% | -8,36% | -6,51% |
| Boi gordo (EUA) 🔴 | 216,27 ¢/lb | -0,79% | -3,23% | -6,78% | -6,44% |
| Suíno (EUA) 🟢 | 54,75 ¢/lb | 0,50% | 3,84% | -35,66% | -35,42% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **11/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **12/12/2026 07:20** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IMOBILIARIO 🟢 | 1.139 | 1,52% | 1,42% | 1.123 | 1.151 |
| UTILITIES 🟢 | 17.924 | 0,78% | 0,75% | 17.791 | 18.118 |
| IEE 🟢 | 123.063 | 0,58% | 0,56% | 122.380 | 124.887 |
| GPTW 🟢 | 1.235 | 0,49% | 0,41% | 1.230 | 1.247 |
| IBHB 🟢 | 1.627 | 0,43% | 0,37% | 1.621 | 1.660 |
| SMALL CAP 🟢 | 1.999 | 0,40% | 0,40% | 1.991 | 2.024 |
| IGNM 🟢 | 4.356 | 0,39% | 0,39% | 4.339 | 4.395 |
| ICONSUMO 🟢 | 2.638 | 0,38% | 0,38% | 2.628 | 2.679 |
| AGFS 🟢 | 1.336 | 0,38% | 0,30% | 1.332 | 1.353 |
| IBEP 🟢 | 1.635 | 0,37% | 0,37% | 1.629 | 1.649 |
| ISE 🟢 | 4.006 | 0,30% | 0,30% | 3.994 | 4.051 |
| BDRX 🟢 | 27.627 | 0,29% | -0,11% | 27.307 | 27.747 |
| INDX 🟢 | 29.952 | 0,26% | 0,25% | 29.877 | 30.193 |
| IBLV 🟢 | 1.302 | 0,23% | 0,08% | 1.301 | 1.312 |
| IVBX2 🟢 | 17.583 | 0,21% | 0,14% | 17.545 | 17.790 |
| ICO2 🟢 | 2.960 | 0,17% | 0,17% | 2.952 | 2.993 |
| IBOV SD TR 🟢 | 1.862 | 0,16% | 0,11% | 1.860 | 1.881 |
| IBEW 🟢 | 1.401 | 0,14% | 0,07% | 1.400 | 1.414 |
| IFINANCEIRO 🟢 | 16.499 | 0,02% | 0,02% | 16.474 | 16.704 |
| IDIVERSA B3 ⚪ | 1.400 | 0,00% | 0,00% | 1.398 | 1.416 |
| IMATBASICOS 🔴 | 5.807 | -0,02% | -0,03% | 5.781 | 5.875 |
| IGC 🔴 | 25.536 | -0,15% | -0,15% | 25.506 | 25.750 |
| I DIVIDENDOS 🔴 | 11.578 | -0,21% | -0,22% | 11.568 | 11.710 |
| IFIX 🔴 | 3.506 | -0,23% | -0,26% | 3.498 | 3.543 |
| IBOVESPA 🔴 | 165.174 | -0,24% | -0,27% | 164.996 | 166.708 |
| IBRASIL 🔴 | 6.457 | -0,25% | -0,26% | 6.450 | 6.519 |
| ITAG 🔴 | 35.563 | -0,25% | -0,25% | 35.526 | 35.907 |
| IFIL 🔴 | 1.547 | -0,26% | -0,32% | 1.544 | 1.564 |
| IGC TRADE 🔴 | 7.331 | -0,26% | -0,26% | 7.324 | 7.403 |
| IBRX100 🔴 | 69.514 | -0,27% | -0,27% | 69.441 | 70.187 |
| IBRX50 🔴 | 27.963 | -0,32% | -0,34% | 27.930 | 28.239 |
| MIDLARGE CAP 🔴 | 3.425 | -0,35% | -0,38% | 3.421 | 3.461 |
| IBEE 🔴 | 4.712 | -0,84% | -1,05% | 4.692 | 4.790 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (10/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 10/12**. Oscilação do dia, aluguel e termo: **BDI de 11/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
>
> Entram no ranking os 452 papéis com volume mediano acima de R$ 1.000.000 por dia (ação 206 · ETF/FII 160 · BDR 70 · unit 8 · outro 8).

> [!warning] 1 papéis líquidos ficaram de fora dos rankings de período
>
> **M1RN34** tiveram desdobramento ou grupamento que a nossa série ainda não absorveu. A variação deles no período seria inventada, não medida.
>
> A barreira poupou 45 suspeitas que caíram no pregão de 26/10 — queda de 50% num dia de circuit breaker é indistinguível de um desdobramento 1:2 para quem só olha a razão — e 96 em que o preço voltou depois, o que desdobramento não faz.

### Maiores altas e baixas · ações e units

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 09/12 · 190 papéis | **MBRF3** +5,0% · **AZUL3** +4,7% · **TUPY3** +2,0% | **AZEV3** -13,9% · **CSNA3** -8,5% · **ONCO3** -8,3% |
| mês | 10/11 · 190 papéis | **HAPV3** +56,2% · **PCAR3** +54,3% · **ARML3** +40,6% | **ONCO3** -55,1% · **PMAM3** -48,0% · **BRKM5** -38,4% |
| ano ⚠️ | 01/01 · 184 papéis | **AZEV3** +105,0% · **TASA4** +101,2% · **JSLG3** +97,0% | **AZEV4** -85,2% · **ONCO3** -83,8% · **BHIA3** -81,0% |
| 360 dias ⚠️ | 15/12/2025 · 182 papéis | **AZEV3** +105,0% · **TASA4** +97,8% · **CBAV3** +77,7% | **AZEV4** -86,5% · **BHIA3** -80,3% · **ONCO3** -78,8% |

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
| **ITUB4** <small>ação</small> R$ 1.171.212.405 | **BBDC4** <small>ação</small> 50.234 negócios |
| **VALE3** <small>ação</small> R$ 1.005.917.946 | **BBAS3** <small>ação</small> 50.144 negócios |
| **BBAS3** <small>ação</small> R$ 907.690.965 | **MXRF11** <small>ETF/FII</small> 47.255 negócios |
| **BPAC11** <small>unit</small> R$ 869.903.000 | **JBSS32** <small>BDR</small> 44.695 negócios |
| **BBDC4** <small>ação</small> R$ 781.988.157 | **CSAN3** <small>ação</small> 42.551 negócios |

<small>Aqui entra toda classe de ativo. Dinheiro negociado em BDR é fluxo real da B3: escondê-lo seria mentir sobre para onde o dinheiro foi, ainda que o papel acompanhe uma empresa de fora.</small>

### Aluguel: o custo de ficar vendido

| papel | posição em aberto | taxa do tomador | de quando |
|---|---|---|---|
| **BOVA11** | R$ 24.446.752.092 | 0,24% a.a. <small>90 ctr</small> | hoje |
| **PETR4** | R$ 13.974.349.512 | 0,62% a.a. <small>2.086 ctr</small> | hoje |
| **VALE3** | R$ 9.960.683.437 | 0,03% a.a. <small>874 ctr</small> | 09/12 |
| **ITUB4** | R$ 8.113.121.099 | 0,06% a.a. <small>1.081 ctr</small> | hoje |
| **BBAS3** | R$ 6.990.788.399 | 0,40% a.a. <small>2.259 ctr</small> | hoje |
| **PETR3** | R$ 5.563.247.490 | 4,10% a.a. <small>1.081 ctr</small> | hoje |
| **BOVV11** | R$ 5.346.206.869 | 0,15% a.a. <small>136 ctr</small> | hoje |
| **ABEV3** | R$ 5.276.433.824 | 0,74% a.a. <small>167 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CMIN3** | 39,69% a.a. | R$ 8.615.789 | caindo · 46,8% → 39,7% desde 26/11 |
| **BEEF3** | 34,75% a.a. | R$ 5.737.044 | caindo · 42,8% → 34,8% desde 26/11 |
| **NATU3** | 28,11% a.a. | R$ 25.482.379 | subindo · 2,4% → 28,1% desde 26/11 |
| **INTB3** | 22,61% a.a. | R$ 34.398.018 | caindo · 30,3% → 22,6% desde 26/11 |
| **PCAR3** | 20,99% a.a. | R$ 1.441.388 | caindo · 24,6% → 21,0% desde 26/11 |
| **CSMG3** | 20,29% a.a. | R$ 155.467.110 | subindo · 2,9% → 20,3% desde 26/11 |
| **MBRF3** | 17,22% a.a. | R$ 50.217.417 | caindo · 22,7% → 17,2% desde 26/11 |
| **BRKM5** | 16,39% a.a. | R$ 1.118.253 | caindo · 22,9% → 16,4% desde 26/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **JHSF3** <small>ação</small> | JHSF PART | 1 | 180d | 1.178.000 |
| **GRND3** <small>ação</small> | GRENDENE | 1 | 27d | 681.400 |
| **PGMN3** <small>ação</small> | PAGUE MENOS | 2 | 174d | 220.000 |
| **UTEC11** <small>ETF/FII</small> | XPETFUSTECH | 3 | 128d | 119.403 |
| **COGN3** <small>ação</small> | COGNA ON | 1 | 122d | 117.700 |
| **TRXF11** <small>ETF/FII</small> | FII TRX REAL | 1 | 95d | 94.580 |
| **PLPL3** <small>ação</small> | PLANOEPLANO | 1 | 31d | 90.000 |
| **VAMO3** <small>ação</small> | VAMOS | 2 | 31d | 70.200 |

<small>79 papéis em 135 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-11.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.765,248 | 14 | 2.093.090 |
| longo | `WDOG27` | 5.799,281 | 34 | 2.543 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,590%** para atravessar esse pedaço — **+0,0295% por dia útil**, ou **+7,70% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,66% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,54% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +5,88% · `DDIF28` +5,96% · `DDIJ28` +6,04%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **0,4 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

### Por que a diferença entre o futuro e a PTAX engana

| ajuste do `WDOF27` contra a PTAX | **+0,428%** |
|---|---|
| carrego de verdade, nos 14 dias úteis que faltam para o vencimento | +0,413% |
| **sobra, que não é carrego** | **+0,014%** |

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
| **DBB (Metais industriais)** | volume 1,86× a mediana | acima do normal | fluxo de ETF |
| **BNO (Petróleo Brent)** | volume 2,32× a mediana | acima do normal | fluxo de ETF |
| **XLE (Setor de energia)** | volume 2,34× a mediana | acima do normal | fluxo de ETF |
| **NATU3 · aluguel** | 2,4% → 28,1% a.a. | 11,9× em 12 pregões | custo de ficar vendido |
| **CSMG3 · aluguel** | 2,9% → 20,3% a.a. | 7,0× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 12/12 às 07:21 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 12/12 às 07:22 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 12/12 às 07:22 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 12/12 às 07:22 |
| Índices da B3 | B3 · acervo diário de índices | 12/12/2026 07:20 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 12/12 às 07:22 |
| O lado | medido sobre o painel do próprio site | 12/12 às 07:22 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

