---
title: "🌍 Mercados"
date: 2026-12-10
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-08
---

> [!warning] Divergência entre números desta página
>
> O fechamento do Ibovespa é de **2026-12-09**, mas as variações de dia, mês, ano e 360 dias são calculadas sobre a série que termina em **2026-12-08**. Os dois números são corretos, só não são do mesmo pregão — não os compare entre si.
>
> Isto é um defeito, não uma característica — está dito aqui porque esconder seria pior.

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-10 · **Ibovespa (fechamento oficial)**: 2026-12-09 · **Ibovespa (série das variações)**: 2026-12-08 · **Dólar (PTAX)**: 2026-12-09 · **Curva de juros**: 2026-12-09 · **O lado (painel de vantagem)**: 2026-12-08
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

**Ibovespa** · fechamento oficial da B3 em 2026-12-09: **168.112** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 167.726 pts | -0,68% | -5,96% | 4,10% | 4,33% |
| Dólar (PTAX) 🔴 | R$ 5,6853 | -1,51% | 2,44% | 3,32% | 5,26% |
| DI 2030 🟢 | 14,260% | 10 p.b. | 46 p.b. | 108 p.b. | 124 p.b. |
| Dólar futuro (WDOF27) | 5.699,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-08); dólar pela PTAX do Banco Central em 2026-12-09, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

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
| Ouro 🔴 | 3.794,00 US$/oz | -0,21% | 3,50% | -12,60% | -12,48% |
| Cobre 🟢 | 5,62 US$/lb | 0,81% | 2,96% | -0,12% | 5,34% |
| Petróleo Brent 🔴 | 87,96 US$/bbl | -1,94% | -8,05% | 44,55% | 45,24% |
| Dollar Index 🔴 | 104,64 pontos | -0,01% | 0,24% | 6,47% | 6,61% |
| Juro EUA 10 anos 🔴 | 4,94 % a.a. | -7 p.b. | 1 p.b. | 77 p.b. | 74 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Platina 🔴 | 1.340,50 US$/oz | -1,11% | 3,11% | -34,11% | -25,96% |
| Paládio 🟢 | 929,50 US$/oz | 0,65% | 6,13% | -42,95% | -41,64% |
| Ouro 🔴 | 3.794,00 US$/oz | -0,21% | 3,50% | -12,60% | -12,48% |
| Prata 🔴 | 45,44 US$/oz | -0,07% | 5,86% | -35,22% | -27,81% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Alumínio 🟢 | 2.887,00 US$/t | 1,04% | 2,13% | -0,66% | 3,55% |
| Cobre 🟢 | 5,62 US$/lb | 0,81% | 2,96% | -0,12% | 5,34% |
| Minério de ferro 🟢 | 91,46 US$/t | 0,60% | 0,83% | -14,63% | -13,76% |
| Aço laminado 🟢 | 1.418,00 US$/t | 0,35% | 1,07% | 51,66% | 56,34% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 87,96 US$/bbl | -1,94% | -8,05% | 44,55% | 45,24% |
| Gás natural 🟢 | 3,67 US$/MMBtu | 0,66% | 8,54% | -0,38% | -8,47% |
| Gasolina 🔴 | 2,48 US$/gal | -0,45% | 1,82% | 45,33% | 43,07% |
| Óleo de aquecimento 🔴 | 3,36 US$/gal | -0,20% | -7,78% | 58,54% | 54,18% |
| Petróleo WTI 🟢 | 82,08 US$/bbl | 0,09% | -0,39% | 42,95% | 44,46% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Trigo 🟢 | 571,75 ¢/bu | 5,98% | 2,01% | 12,77% | 9,79% |
| Milho 🟢 | 455,75 ¢/bu | 3,76% | 3,46% | 3,52% | 3,64% |
| Aveia 🔴 | 359,25 ¢/bu | -2,58% | 1,55% | 18,76% | 28,65% |
| Arroz 🔴 | 18,30 US$/cwt | -2,09% | -1,43% | 90,67% | 85,55% |
| Óleo de soja 🟢 | 58,06 ¢/lb | 0,73% | -0,67% | 20,78% | 17,34% |
| Farelo de soja 🔴 | 351,00 US$/t | -0,65% | -3,73% | 19,19% | 15,65% |
| Soja 🟢 | 1.276,50 ¢/bu | 0,55% | 1,23% | 23,87% | 19,10% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suco de laranja 🟢 | 135,70 ¢/lb | 4,55% | 10,91% | -33,87% | -16,83% |
| Café arábica 🟢 | 278,75 ¢/lb | 1,86% | 2,22% | -20,07% | -29,82% |
| Cacau 🔴 | 5.349,00 US$/t | -0,71% | 5,42% | -11,81% | -14,09% |
| Açúcar 🟢 | 17,70 ¢/lb | 0,68% | -5,25% | 17,92% | 17,22% |
| Algodão 🟢 | 91,58 ¢/lb | 0,44% | 11,74% | 42,49% | 43,23% |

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
> Rankings e mais negociadas: **nossa base até 08/12**. Oscilação do dia, aluguel, termo e opções: **BDI de 09/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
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
| **Milho** | 3,76% | z 2,7 | internacional |
| **Trigo** | 5,98% | z 3,2 | internacional |
| **PPLT (Platina)** | volume 2,10× a mediana | acima do normal | fluxo de ETF |
| **CORN (Milho)** | volume 0,47× a mediana | abaixo do normal | fluxo de ETF |
| **SOYB (Soja)** | volume 0,17× a mediana | abaixo do normal | fluxo de ETF |
| **UUP (Dólar)** | volume 1,97× a mediana | acima do normal | fluxo de ETF |
| **Dólar (PTAX)** | -1,51% | z -2.55 (mediana/MAD) | Brasil |
| **CSMG3 · aluguel** | 1,3% → 21,9% a.a. | 16,4× em 12 pregões | custo de ficar vendido |
| **NATU3 · aluguel** | 2,4% → 17,1% a.a. | 7,2× em 12 pregões | custo de ficar vendido |
| **KEPL3 · aluguel** | 0,1% → 14,5% a.a. | 181,2× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 10/12 às 03:23 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 10/12 às 03:23 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 10/12 às 03:23 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 10/12 às 03:23 |
| Índices da B3 | B3 · acervo diário de índices | 10/12/2026 03:21 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 10/12 às 03:23 |
| O lado | medido sobre o painel do próprio site | 09/12 às 19:10 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

