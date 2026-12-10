---
title: "🌍 Mercados"
date: 2026-12-10
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-09
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-10 · **Ibovespa (fechamento oficial)**: 2026-12-09 · **Dólar (PTAX)**: 2026-12-09 · **Curva de juros**: 2026-12-09 · **O lado (painel de vantagem)**: 2026-12-09
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1023 pregões (2022-11-03 a 2026-12-09), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | risco entrando · Ibovespa +0.23%, dólar -1.51%, juro -14 p.b. | FORA | 234 casos · subiu em 51,7% (± 3,3 p.p.) · p=0,601 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | abaixo da média de 21 dias · média de 21 abaixo da de 63 | FORA | 219 casos · subiu em 50,7% (± 3,4 p.p.) · p=0,839 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.097% no dia seguin | FORA | 126 casos · subiu em 46,8% (± 4,5 p.p.) · p=0,476 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje -14 p.b. | FORA | 126 casos · subiu em 43,7% (± 4,5 p.p.) · p=0,154 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 0.23% contra 0.69% típicos de 21 dias — abaixo do normal | NÃO DÁ LADO · DIMENSIONA | razão 0.33 contra a mediana de 21 dias | dia parado costuma anteceder dia grande; não confundir calma com segurança |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-09: **168.112** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🟢 | 168.112 pts | 0,23% | -5,74% | 4,34% | 4,57% |
| Dólar (PTAX) 🔴 | R$ 5,6853 | -1,51% | 2,44% | 3,32% | 5,26% |
| DI 2030 🔴 | 14,120% | -14 p.b. | 32 p.b. | 94 p.b. | 110 p.b. |
| Dólar futuro (WDOF27) | 5.699,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-09); dólar pela PTAX do Banco Central em 2026-12-09, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-09

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,74% | 13,85% | 14,05% | 14,29% | 14,42% | **68 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 68 p.b. — 91 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟢 **risco entrando** em 2026-12-09
>
> Ibovespa +0,23% · dólar -1,51% · juro -14 p.b.
>
> Nos últimos 21 pregões, **11 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.335** | 75 | -0.443 | -0.203 |
| Ibovespa × juro | **-0.661** | 31 | -0.734 | -0.61 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (30 pregões): Ibovespa × dólar **-0.337** · Ibovespa × juro **-0.668**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.805,60 US$/oz | 0,10% | 3,81% | -12,34% | -12,22% |
| Cobre 🟢 | 5,63 US$/lb | 0,96% | 3,11% | 0,04% | 5,50% |
| Petróleo Brent 🟢 | 89,98 US$/bbl | 0,31% | -5,94% | 47,87% | 48,58% |
| Dollar Index 🟢 | 104,83 pontos | 0,17% | 0,42% | 6,66% | 6,80% |
| Juro EUA 10 anos 🔴 | 4,94 % a.a. | -7 p.b. | 1 p.b. | 77 p.b. | 74 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Paládio 🟢 | 938,00 US$/oz | 1,57% | 7,10% | -42,43% | -41,11% |
| Platina 🔴 | 1.341,90 US$/oz | -1,01% | 3,22% | -34,04% | -25,88% |
| Prata 🟢 | 45,83 US$/oz | 0,80% | 6,79% | -34,65% | -27,18% |
| Ouro 🟢 | 3.805,60 US$/oz | 0,10% | 3,81% | -12,34% | -12,22% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Alumínio 🔴 | 2.808,25 US$/t | -2,73% | -0,65% | -3,37% | 1,62% |
| Cobre 🟢 | 5,63 US$/lb | 0,96% | 3,11% | 0,04% | 5,50% |
| Minério de ferro 🟢 | 91,46 US$/t | 0,60% | 0,83% | -14,63% | -13,76% |
| Aço laminado 🟢 | 1.420,00 US$/t | 0,14% | 1,21% | 51,87% | 56,56% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Gás natural 🟢 | 3,67 US$/MMBtu | 0,71% | 8,60% | -0,33% | -8,42% |
| Óleo de aquecimento 🔴 | 3,36 US$/gal | -0,36% | -7,93% | 58,29% | 53,93% |
| Petróleo Brent 🟢 | 89,98 US$/bbl | 0,31% | -5,94% | 47,87% | 48,58% |
| Petróleo WTI 🟢 | 82,20 US$/bbl | 0,23% | -0,24% | 43,16% | 44,67% |
| Gasolina 🔴 | 2,48 US$/gal | -0,22% | 2,05% | 45,66% | 43,40% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Trigo 🟢 | 574,50 ¢/bu | 6,49% | 2,50% | 13,31% | 10,32% |
| Aveia 🟢 | 374,75 ¢/bu | 4,31% | 5,94% | 23,88% | 33,36% |
| Milho 🟢 | 454,50 ¢/bu | 3,47% | 3,18% | 3,24% | 3,35% |
| Arroz 🔴 | 18,30 US$/cwt | -2,09% | -1,43% | 90,67% | 85,55% |
| Óleo de soja 🟢 | 58,42 ¢/lb | 1,35% | -0,05% | 21,53% | 18,07% |
| Farelo de soja 🔴 | 349,20 US$/t | -1,16% | -4,22% | 18,57% | 15,06% |
| Soja 🟢 | 1.274,00 ¢/bu | 0,35% | 1,03% | 23,63% | 18,87% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suco de laranja 🟢 | 135,70 ¢/lb | 4,55% | 10,91% | -33,87% | -16,83% |
| Café arábica 🔴 | 275,40 ¢/lb | -1,20% | 0,99% | -21,03% | -28,97% |
| Cacau 🔴 | 5.318,00 US$/t | -0,58% | 4,81% | -12,32% | -8,67% |
| Algodão 🟢 | 91,43 ¢/lb | 0,27% | 11,55% | 42,26% | 42,99% |
| Açúcar 🔴 | 17,67 ¢/lb | -0,17% | -5,41% | 17,72% | 18,19% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suíno (EUA) 🟢 | 54,45 ¢/lb | 0,97% | 3,27% | -36,02% | -34,65% |
| Bezerro (EUA) 🔴 | 322,80 ¢/lb | -0,62% | -1,61% | -7,84% | -4,81% |
| Boi gordo (EUA) 🔴 | 217,18 ¢/lb | -0,07% | -2,83% | -6,39% | -5,49% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **09/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **10/12/2026 03:21** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IMOBILIARIO 🟢 | 1.148 | 0,88% | 0,88% | 1.137 | 1.157 |
| IBHB 🟢 | 1.679 | 0,84% | 0,84% | 1.665 | 1.690 |
| IBLV 🟢 | 1.320 | 0,69% | 0,69% | 1.311 | 1.333 |
| ICO2 🟢 | 3.021 | 0,67% | 0,67% | 3.000 | 3.043 |
| IBEW 🟢 | 1.424 | 0,49% | 0,49% | 1.415 | 1.436 |
| IVBX2 🟢 | 17.904 | 0,43% | 0,44% | 17.798 | 18.026 |
| GPTW 🟢 | 1.259 | 0,40% | 0,32% | 1.252 | 1.267 |
| I DIVIDENDOS 🟢 | 11.738 | 0,35% | 0,35% | 11.666 | 11.839 |
| IFINANCEIRO 🟢 | 16.826 | 0,31% | 0,31% | 16.664 | 16.972 |
| IBRX50 🟢 | 28.456 | 0,30% | 0,30% | 28.271 | 28.700 |
| IGC TRADE 🟢 | 7.460 | 0,27% | 0,27% | 7.411 | 7.525 |
| IGC 🟢 | 25.974 | 0,25% | 0,25% | 25.806 | 26.183 |
| ITAG 🟢 | 36.182 | 0,25% | 0,25% | 35.947 | 36.498 |
| ISE 🟢 | 4.072 | 0,25% | 0,25% | 4.053 | 4.108 |
| MIDLARGE CAP 🟢 | 3.484 | 0,23% | 0,23% | 3.462 | 3.515 |
| IBOVESPA 🟢 | 168.112 | 0,23% | 0,23% | 167.039 | 169.547 |
| IBRX100 🟢 | 70.754 | 0,22% | 0,22% | 70.301 | 71.366 |
| IBRASIL 🟢 | 6.572 | 0,21% | 0,21% | 6.530 | 6.628 |
| IDIVERSA B3 🟢 | 1.429 | 0,21% | 0,21% | 1.420 | 1.439 |
| IBEE 🟢 | 4.797 | 0,19% | 0,23% | 4.761 | 4.837 |
| UTILITIES 🟢 | 18.071 | 0,13% | 0,14% | 17.968 | 18.240 |
| IGNM 🟢 | 4.421 | 0,09% | 0,09% | 4.392 | 4.450 |
| IBEP 🟢 | 1.659 | 0,06% | 0,06% | 1.648 | 1.672 |
| IEE 🟢 | 124.336 | 0,05% | 0,09% | 123.783 | 125.488 |
| SMALL CAP 🟢 | 2.043 | 0,05% | 0,05% | 2.031 | 2.057 |
| IBOV SD TR ⚪ | 1.876 | 0,00% | 0,00% | 1.865 | 1.891 |
| ICONSUMO 🔴 | 2.684 | -0,15% | -0,15% | 2.675 | 2.710 |
| INDX 🔴 | 30.469 | -0,50% | -0,50% | 30.356 | 30.803 |
| BDRX 🔴 | 27.880 | -0,69% | -0,54% | 27.595 | 28.030 |
| IFIL 🔴 | 1.564 | -0,70% | -0,70% | 1.558 | 1.577 |
| IFIX 🔴 | 3.544 | -0,70% | -0,73% | 3.532 | 3.574 |
| IMATBASICOS 🔴 | 5.938 | -1,44% | -1,46% | 5.888 | 6.047 |
| AGFS 🔴 | 1.353 | -1,53% | -1,53% | 1.349 | 1.376 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (08/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 09/12**. Oscilação do dia, aluguel, termo e opções: **BDI de 09/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
>
> Entram no ranking os 448 papéis com volume mediano acima de R$ 1.000.000 por dia (ação 201 · ETF/FII 161 · BDR 70 · unit 8 · outro 8).

> [!warning] 2 papéis líquidos ficaram de fora dos rankings de período
>
> **AZUL53**, **M1RN34** tiveram desdobramento ou grupamento que a nossa série ainda não absorveu. A variação deles no período seria inventada, não medida.
>
> A barreira poupou 45 suspeitas que caíram no pregão de 26/10 — queda de 50% num dia de circuit breaker é indistinguível de um desdobramento 1:2 para quem só olha a razão — e 96 em que o preço voltou depois, o que desdobramento não faz.

### Maiores altas e baixas · ações e units

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 08/12 · 185 papéis | **AZEV3** +30,0% · **HBRE3** +7,2% · **CASH3** +6,8% | **PMAM3** -6,7% · **AZUL3** -6,1% · **CSAN3** -6,0% |
| mês | 09/11 · 185 papéis | **PCAR3** +62,6% · **HAPV3** +50,1% · **MGLU3** +49,3% | **ONCO3** -53,8% · **PMAM3** -46,2% · **BRKM5** -40,1% |
| ano ⚠️ | 01/01 · 179 papéis | **AZEV3** +138,2% · **TASA4** +110,1% · **JSLG3** +105,9% | **AZEV4** -84,8% · **ONCO3** -82,3% · **BHIA3** -81,0% |
| 360 dias ⚠️ | 14/12/2025 · 177 papéis | **AZEV3** +138,2% · **TASA4** +102,3% · **CBAV3** +81,4% | **AZEV4** -86,1% · **BHIA3** -80,8% · **BRKM5** -77,2% |

### BDRs — separados de propósito

A variação de um BDR é a empresa lá fora multiplicada pelo dólar. É informação boa e responde outra pergunta: misturá-la com ação brasileira faria o ranking da B3 falar sobre Nasdaq.

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 08/12 · 69 papéis | **MUTC34** +9,3% · **M2ST34** +8,0% · **ROXO34** +7,9% | **O1KT34** -6,6% · **N2ET34** -5,4% · **C2RW34** -4,8% |
| mês | 09/11 · 68 papéis | **F1TN34** +52,0% · **Z2SC34** +42,1% · **P2AN34** +41,4% | **M2ST34** -43,3% · **IBIT39** -29,7% · **NVDC34** -23,5% |
| ano ⚠️ | 01/01 · 64 papéis | **D1EL34** +182,0% · **MUTC34** +160,3% · **P2AN34** +155,4% | **M2ST34** -54,2% · **C2OI34** -52,5% · **STOC34** -51,1% |
| 360 dias ⚠️ | 14/12/2025 · 64 papéis | **MUTC34** +219,0% · **D1EL34** +180,0% · **P2AN34** +152,4% | **M2ST34** -58,4% · **C2OI34** -58,1% · **STOC34** -51,6% |

### ETFs e FIIs

| período | desde | maiores altas | maiores baixas |
|---|---|---|---|
| dia | 08/12 · 137 papéis | **XBCI11** +6,9% · **QBTC11** +5,6% · **BITH11** +5,2% | **PVBI11** -3,0% · **PSEC11** -2,9% · **RBVA11** -2,5% |
| mês | 09/11 · 134 papéis | **HIGH11** +7,6% · **KORE11** +4,2% · **DOLA11** +3,7% | **XBCI11** -46,8% · **COIN11** -31,4% · **HODL11** -30,7% |
| ano ⚠️ | 01/01 · 126 papéis | **CHIP11** +23,7% · **SPBZ11** +14,7% · **SPXR11** +14,2% | **TGAR11** -67,8% · **COIN11** -54,1% · **TRXF11** -47,8% |
| 360 dias ⚠️ | 14/12/2025 · 123 papéis | **CHIP11** +28,4% · **UTEC11** +16,6% · **SPBZ11** +16,4% | **TGAR11** -65,7% · **COIN11** -55,7% · **SOLH11** -49,6% |

<small>⚠️ marca a janela que atravessa 26/10, o pregão do circuit breaker: dos dois lados dessa data o mercado não é o mesmo, e a variação acumulada mistura os dois.</small>

### Para onde foi o dinheiro no dia

| por volume financeiro | por número de negócios |
|---|---|
| **PETR4** <small>ação</small> R$ 1.307.674.848 | **BOVA11** <small>ETF/FII</small> 84.477 negócios |
| **VALE3** <small>ação</small> R$ 1.117.204.510 | **PETR4** <small>ação</small> 57.250 negócios |
| **BOVA11** <small>ETF/FII</small> R$ 753.400.452 | **BBAS3** <small>ação</small> 52.670 negócios |
| **BBAS3** <small>ação</small> R$ 741.496.081 | **RAIL3** <small>ação</small> 52.106 negócios |
| **EMBJ3** <small>ação</small> R$ 723.232.193 | **B3SA3** <small>ação</small> 50.831 negócios |
| **B3SA3** <small>ação</small> R$ 720.989.733 | **MXRF11** <small>ETF/FII</small> 47.035 negócios |

<small>Aqui entra toda classe de ativo. Dinheiro negociado em BDR é fluxo real da B3: escondê-lo seria mentir sobre para onde o dinheiro foi, ainda que o papel acompanhe uma empresa de fora.</small>

### Aluguel: o custo de ficar vendido

| papel | posição em aberto | taxa do tomador | de quando |
|---|---|---|---|
| **BOVA11** | R$ 24.642.577.543 | 0,22% a.a. <small>579 ctr</small> | hoje |
| **PETR4** | R$ 12.691.908.547 | 1,46% a.a. <small>214 ctr</small> | hoje |
| **VALE3** | R$ 9.713.196.712 | 0,03% a.a. <small>874 ctr</small> | hoje |
| **ITUB4** | R$ 8.094.998.351 | 0,06% a.a. <small>593 ctr</small> | hoje |
| **BBAS3** | R$ 6.825.576.319 | 0,43% a.a. <small>1.170 ctr</small> | hoje |
| **PETR3** | R$ 5.375.809.847 | 4,13% a.a. <small>548 ctr</small> | hoje |
| **BOVV11** | R$ 5.279.884.008 | 0,15% a.a. <small>28 ctr</small> | 08/12 |
| **BBSE3** | R$ 5.034.272.697 | 0,15% a.a. <small>7.765 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 43,05% a.a. | R$ 13.894.938 | caindo · 48,5% → 43,0% desde 24/11 |
| **CMIN3** | 40,01% a.a. | R$ 46.052.930 | caindo · 47,3% → 40,0% desde 24/11 |
| **BEEF3** | 35,59% a.a. | R$ 22.740.479 | caindo · 40,7% → 35,6% desde 24/11 |
| **INTB3** | 25,03% a.a. | R$ 20.595.307 | caindo · 30,4% → 25,0% desde 24/11 |
| **CSMG3** | 21,84% a.a. | R$ 75.375.677 | subindo · 2,3% → 21,8% desde 24/11 |
| **PCAR3** | 21,43% a.a. | R$ 7.470.736 | caindo · 24,4% → 21,4% desde 24/11 |
| **MBRF3** | 18,54% a.a. | R$ 2.044.651 | caindo · 22,9% → 18,5% desde 24/11 |
| **BRKM5** | 17,29% a.a. | R$ 3.844.508 | caindo · 23,3% → 17,3% desde 24/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **VBBR3** <small>ação</small> | VIBRA | 1 | 120d | 3.077.000 |
| **LJQQ3** <small>ação</small> | QUERO-QUERO | 1 | 35d | 890.000 |
| **ENGI11** <small>unit</small> | ENERGISA | 2 | 120d | 690.700 |
| **ITUB4** <small>ação</small> | ITAUUNIBANCO | 4 | 61d | 679.900 |
| **TEND3** <small>ação</small> | TENDA | 1 | 124d | 620.000 |
| **PGMN3** <small>ação</small> | PAGUE MENOS | 4 | 94d | 504.200 |
| **VAMO3** <small>ação</small> | VAMOS | 1 | 30d | 335.000 |
| **PCAR3** <small>ação</small> | P.ACUCAR-CBD | 2 | 64d | 330.000 |

<small>86 papéis em 141 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-09.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.713,868 | 16 | 2.598.117 |
| longo | `WDOG27` | 5.747,479 | 36 | 3.980 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,588%** para atravessar esse pedaço — **+0,0294% por dia útil**, ou **+7,67% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,66% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,57% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +7,70% · `DDIF28` +7,63% · `DDIJ28` +7,46%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **2,0 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

### Por que a diferença entre o futuro e a PTAX engana

| ajuste do `WDOF27` contra a PTAX | **+0,502%** |
|---|---|
| carrego de verdade, nos 16 dias úteis que faltam para o vencimento | +0,471% |
| **sobra, que não é carrego** | **+0,032%** |

A sobra não é o mercado apostando em alta do dólar. A PTAX é fixada por volta das 13h; o ajuste do futuro sai no fechamento. São cinco horas de pregão entre uma medida e outra, e tudo que o dólar andou nesse intervalo aparece como se fosse prêmio.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0294% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Milho** | 3,47% | z 2,5 | internacional |
| **Trigo** | 6,49% | z 3,5 | internacional |
| **PPLT (Platina)** | volume 2,10× a mediana | acima do normal | fluxo de ETF |
| **CORN (Milho)** | volume 0,47× a mediana | abaixo do normal | fluxo de ETF |
| **SOYB (Soja)** | volume 0,17× a mediana | abaixo do normal | fluxo de ETF |
| **UUP (Dólar)** | volume 1,97× a mediana | acima do normal | fluxo de ETF |
| **Dólar (PTAX)** | -1,51% | z -2.55 (mediana/MAD) | Brasil |
| **CSMG3 · aluguel** | 2,3% → 21,8% a.a. | 9,3× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 10/12 às 08:42 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 10/12 às 08:42 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 10/12 às 08:42 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 10/12 às 08:42 |
| Índices da B3 | B3 · acervo diário de índices | 10/12/2026 03:21 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 10/12 às 08:42 |
| O lado | medido sobre o painel do próprio site | 10/12 às 08:42 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

