---
title: "🌍 Mercados"
date: 2026-12-02
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-01
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-02 · **Ibovespa (fechamento oficial)**: 2026-12-01 · **Dólar (PTAX)**: 2026-12-02 · **Curva de juros**: 2026-12-01 · **O lado (painel de vantagem)**: 2026-12-01
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1023 pregões (2022-10-25 a 2026-12-01), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | risco saindo · Ibovespa -2.08%, dólar +0.33%, juro +9 p.b. | FORA | 221 casos · subiu em 55,2% (± 3,4 p.p.) · p=0,122 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | acima da média de 21 dias · média de 21 abaixo da de 63 | FORA | 170 casos · subiu em 54,1% (± 3,8 p.p.) · p=0,283 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.09% no dia seguint | FORA | 126 casos · subiu em 46,0% (± 4,5 p.p.) · p=0,373 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje +9 p.b. | FORA | 126 casos · subiu em 42,9% (± 4,5 p.p.) · p=0,109 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 2.08% contra 0.95% típicos de 21 dias — muito acima do normal | NÃO DÁ LADO · DIMENSIONA | razão 2.19 contra a mediana de 21 dias | reduzir tamanho: um stop do tamanho de sempre vira stop apertado |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-01: **174.631** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 174.631 pts | -2,08% | -2,08% | 8,38% | 10,97% |
| Dólar (PTAX) 🟢 | R$ 5,5912 | 0,41% | 0,74% | 1,61% | 4,69% |
| DI 2030 🟢 | 13,890% | 9 p.b. | 9 p.b. | 71 p.b. | 70 p.b. |
| Dólar futuro (WDOF27) | 5.627,00 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-01); dólar pela PTAX do Banco Central em 2026-12-02, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 43 vencimentos negociados em 2026-12-01

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,65% | 13,63% | 13,80% | 14,02% | 14,18% | **53 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 53 p.b. — 76 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟢 **risco saindo** em 2026-12-01
>
> Ibovespa -2,08% · dólar +0,33% · juro +9 p.b.
>
> Nos últimos 21 pregões, **11 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.481** | 42 | -0.44 | -0.181 ⚠️ |
| Ibovespa × juro | **-0.604** | 43 | -0.724 | -0.592 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (24 pregões): Ibovespa × dólar **-0.341** · Ibovespa × juro **-0.675**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.686,30 US$/oz | 1,62% | 0,56% | -15,08% | -13,12% |
| Cobre 🟢 | 5,66 US$/lb | 2,83% | 3,63% | 0,53% | 5,17% |
| Petróleo Brent 🔴 | 93,00 US$/bbl | -1,89% | -2,78% | 52,83% | 45,88% |
| Dollar Index 🟢 | 104,85 pontos | 0,12% | 0,44% | 6,68% | 5,92% |
| Juro EUA 10 anos 🟢 | 5,08 % a.a. | 2 p.b. | 15 p.b. | 91 p.b. | 94 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Paládio 🟢 | 966,50 US$/oz | 9,48% | 10,36% | -40,68% | -34,36% |
| Prata 🟢 | 44,74 US$/oz | 4,55% | 4,26% | -36,20% | -23,41% |
| Platina 🟢 | 1.319,50 US$/oz | 1,91% | 1,49% | -35,14% | -20,27% |
| Ouro 🟢 | 3.686,30 US$/oz | 1,62% | 0,56% | -15,08% | -13,12% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Cobre 🟢 | 5,66 US$/lb | 2,83% | 3,63% | 0,53% | 5,17% |
| Aço laminado 🟢 | 1.445,00 US$/t | 2,70% | 2,99% | 54,55% | 59,14% |
| Minério de ferro 🟢 | 91,28 US$/t | 0,63% | 0,63% | -14,80% | -14,88% |
| Alumínio 🟢 | 2.862,50 US$/t | 0,23% | 1,26% | -1,51% | 0,05% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 93,00 US$/bbl | -1,89% | -2,78% | 52,83% | 45,88% |
| Gasolina 🟢 | 2,58 US$/gal | 1,74% | 5,91% | 51,17% | 40,56% |
| Petróleo WTI 🟢 | 87,45 US$/bbl | 1,20% | 6,13% | 52,30% | 45,56% |
| Gás natural 🟢 | 3,52 US$/MMBtu | 0,89% | 3,93% | -4,61% | -33,52% |
| Óleo de aquecimento 🟢 | 3,76 US$/gal | 0,01% | 3,02% | 77,11% | 58,95% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aveia 🟢 | 380,25 ¢/bu | 5,99% | 7,49% | 25,70% | 28,25% |
| Trigo 🟢 | 594,75 ¢/bu | 5,36% | 6,11% | 17,31% | 10,65% |
| Milho 🟢 | 465,50 ¢/bu | 4,37% | 5,68% | 5,74% | 6,58% |
| Óleo de soja 🟢 | 60,46 ¢/lb | 1,77% | 3,44% | 25,77% | 17,72% |
| Farelo de soja 🔴 | 361,30 US$/t | -1,69% | -0,91% | 22,68% | 18,58% |
| Arroz 🟢 | 18,77 US$/cwt | 0,40% | 1,13% | 95,62% | 87,98% |
| Soja 🟢 | 1.274,00 ¢/bu | 0,24% | 1,03% | 23,63% | 15,27% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Cacau 🟢 | 5.461,00 US$/t | 7,14% | 7,63% | -9,96% | -3,23% |
| Algodão 🟢 | 88,33 ¢/lb | 2,20% | 7,77% | 37,44% | 42,17% |
| Suco de laranja 🟢 | 134,80 ¢/lb | 1,85% | 10,18% | -34,31% | -7,48% |
| Açúcar 🔴 | 18,13 ¢/lb | -0,93% | -2,94% | 20,79% | 22,50% |
| Café arábica 🔴 | 266,45 ¢/lb | -0,30% | -2,29% | -23,60% | -34,41% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suíno (EUA) 🟢 | 57,78 ¢/lb | 5,09% | 9,58% | -32,11% | -29,24% |
| Bezerro (EUA) 🔴 | 325,40 ¢/lb | -2,55% | -0,82% | -7,09% | -4,03% |
| Boi gordo (EUA) 🔴 | 223,27 ¢/lb | -0,63% | -0,10% | -3,76% | -1,71% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **01/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **02/12/2026 06:31** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| BDRX 🟢 | 28.391 | 1,25% | 0,80% | 27.985 | 28.391 |
| IBEE 🔴 | 4.957 | -0,78% | -0,84% | 4.949 | 5.023 |
| IMATBASICOS 🔴 | 6.189 | -0,98% | -0,98% | 6.162 | 6.271 |
| INDX 🔴 | 30.942 | -1,54% | -1,54% | 30.831 | 31.449 |
| IBLV 🔴 | 1.361 | -1,59% | -1,59% | 1.360 | 1.388 |
| IGC 🔴 | 26.970 | -1,97% | -1,98% | 26.969 | 27.613 |
| IBOV SD TR 🔴 | 1.982 | -1,98% | -1,98% | 1.980 | 2.030 |
| IBRX50 🔴 | 29.451 | -1,99% | -1,95% | 29.450 | 30.161 |
| MIDLARGE CAP 🔴 | 3.601 | -1,99% | -1,93% | 3.601 | 3.688 |
| ITAG 🔴 | 37.643 | -2,01% | -2,01% | 37.642 | 38.562 |
| IBRASIL 🔴 | 6.826 | -2,02% | -2,04% | 6.826 | 6.993 |
| AGFS 🔴 | 1.447 | -2,03% | -2,10% | 1.446 | 1.483 |
| IGC TRADE 🔴 | 7.762 | -2,04% | -2,04% | 7.761 | 7.954 |
| IBRX100 🔴 | 73.441 | -2,04% | -2,04% | 73.435 | 75.248 |
| IFIX 🔴 | 3.615 | -2,06% | -2,03% | 3.615 | 3.695 |
| IGNM 🔴 | 4.597 | -2,07% | -2,07% | 4.596 | 4.710 |
| UTILITIES 🔴 | 19.039 | -2,07% | -2,08% | 19.002 | 19.503 |
| IBOVESPA 🔴 | 174.631 | -2,08% | -2,05% | 174.616 | 178.968 |
| IFIL 🔴 | 1.595 | -2,09% | -2,09% | 1.595 | 1.632 |
| IBEW 🔴 | 1.480 | -2,12% | -2,12% | 1.480 | 1.517 |
| I DIVIDENDOS 🔴 | 12.292 | -2,22% | -2,22% | 12.283 | 12.613 |
| IEE 🔴 | 130.908 | -2,23% | -2,24% | 130.586 | 134.431 |
| SMALL CAP 🔴 | 2.200 | -2,44% | -2,44% | 2.195 | 2.266 |
| IDIVERSA B3 🔴 | 1.507 | -2,46% | -2,46% | 1.506 | 1.549 |
| IBEP 🔴 | 1.734 | -2,47% | -2,47% | 1.734 | 1.784 |
| ISE 🔴 | 4.307 | -2,58% | -2,58% | 4.307 | 4.437 |
| IVBX2 🔴 | 18.874 | -2,64% | -2,61% | 18.864 | 19.425 |
| GPTW 🔴 | 1.364 | -2,85% | -2,85% | 1.363 | 1.409 |
| IFINANCEIRO 🔴 | 18.054 | -2,97% | -2,97% | 18.047 | 18.711 |
| IMOBILIARIO 🔴 | 1.239 | -2,98% | -2,98% | 1.235 | 1.284 |
| ICO2 🔴 | 3.183 | -2,99% | -2,99% | 3.182 | 3.291 |
| ICONSUMO 🔴 | 2.858 | -3,05% | -3,05% | 2.855 | 2.957 |
| IBHB 🔴 | 1.875 | -3,35% | -3,50% | 1.874 | 1.954 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (30/11/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 17/11**. Oscilação do dia, aluguel, termo e opções: **BDI de 01/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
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
| **BOVA11** | R$ 23.204.267.522 | 0,54% a.a. <small>43 ctr</small> | hoje |
| **PETR4** | R$ 10.494.911.286 | 0,93% a.a. <small>200 ctr</small> | hoje |
| **VALE3** | R$ 9.158.778.046 | 0,04% a.a. <small>327 ctr</small> | hoje |
| **ITUB4** | R$ 7.468.726.801 | 0,07% a.a. <small>26 ctr</small> | 30/11 |
| **BBAS3** | R$ 7.096.055.879 | 0,50% a.a. <small>382 ctr</small> | hoje |
| **PETR3** | R$ 6.448.061.357 | 3,74% a.a. <small>245 ctr</small> | hoje |
| **BOVV11** | R$ 5.921.661.443 | 0,16% a.a. <small>53 ctr</small> | hoje |
| **BBSE3** | R$ 4.775.480.834 | 0,13% a.a. <small>576 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 11 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 49,71% a.a. | R$ 8.168.092 | subindo · 31,4% → 49,7% desde 16/11 |
| **BEEF3** | 42,75% a.a. | R$ 6.636.065 | subindo · 3,1% → 42,8% desde 16/11 |
| **CMIN3** | 42,24% a.a. | R$ 9.491.453 | caindo · 50,4% → 42,2% desde 16/11 |
| **INTB3** | 29,17% a.a. | R$ 2.434.946 | subindo · 27,1% → 29,2% desde 16/11 |
| **YDUQ3** | 17,09% a.a. | R$ 5.068.323 | caindo · 21,5% → 17,1% desde 16/11 |
| **CSMG3** | 12,72% a.a. | R$ 109.389.902 | subindo · 0,5% → 12,7% desde 16/11 |
| **GGPS3** | 12,53% a.a. | R$ 9.713.419 | caindo · 13,4% → 12,5% desde 16/11 |
| **TOTS3** | 9,20% a.a. | R$ 12.854.588 | caindo · 10,6% → 9,2% desde 16/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **ASAI3** <small>ação</small> | ASSAI | 1 | 90d | 1.000.000 |
| **GOLD11** <small>ETF/FII</small> | TREND OURO | 1 | 90d | 600.214 |
| **CVCB3** <small>ação</small> | CVC BRASIL | 1 | 90d | 380.000 |
| **NATU3** <small>ação</small> | NATURA | 1 | 34d | 300.000 |
| **VAMO3** <small>ação</small> | VAMOS | 1 | 17d | 294.800 |
| **XINA11** <small>ETF/FII</small> | XPETFCHINA | 1 | 34d | 145.349 |
| **LIGT3** <small>ação</small> | LIGHT S/A | 1 | 30d | 102.000 |
| **BHIA3** <small>ação</small> | CASAS BAHIA | 1 | 180d | 100.000 |

<small>75 papéis em 75 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-01.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.612,876 | 22 | 2.712.961 |
| longo | `WDOG27` | 5.645,257 | 42 | 3.245 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,577%** para atravessar esse pedaço — **+0,0288% por dia útil**, ou **+7,52% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,69% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,74% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +5,58% · `DDIF28` +5,67% · `DDIJ28` +5,82%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **0,1 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

### Por que a diferença entre o futuro e a PTAX engana

> [!note] Hoje não dá para medir esse pedaço
> PTAX é de 2026-12-02 e o boletim é de 2026-12-01. Comparar o ajuste de um dia com a PTAX de outro é exatamente o erro que esta seção existe para explicar, então o número não sai.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0288% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Paládio** | 9,48% | z 2,7 | internacional |
| **Aço laminado** | 2,70% | z 3,3 | internacional |
| **Milho** | 4,37% | z 3,2 | internacional |
| **Trigo** | 5,36% | z 2,9 | internacional |
| **Suíno (EUA)** | 5,09% | z 2,7 | internacional |
| **PALL (Paládio)** | volume 1,91× a mediana | acima do normal | fluxo de ETF |
| **CPER (Cobre)** | volume 0,44× a mediana | abaixo do normal | fluxo de ETF |
| **DBA (Agrícolas)** | volume 0,38× a mediana | abaixo do normal | fluxo de ETF |
| **DIA (Dow Jones)** | volume 0,48× a mediana | abaixo do normal | fluxo de ETF |
| **BEEF3 · aluguel** | 3,1% → 42,8% a.a. | 13,7× em 11 pregões | custo de ficar vendido |
| **CSMG3 · aluguel** | 0,5% → 12,7% a.a. | 27,7× em 11 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 02/12 às 19:06 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 02/12 às 19:06 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 02/12 às 19:06 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 02/12 às 19:06 |
| Índices da B3 | B3 · acervo diário de índices | 02/12/2026 06:31 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 02/12 às 19:06 |
| O lado | medido sobre o painel do próprio site | 02/12 às 19:06 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

