---
title: "🌍 Mercados"
date: 2026-12-03
tags: [mercados]
description: "O que mandou no dia: internacional, Brasil, a sincronia entre Ibovespa, dólar e juro, os índices da B3 e onde está — ou não está — a vantagem"
pregao: 2026-12-02
---

> [!note] A que pregão se refere cada bloco
>
> **Internacional**: 2026-12-03 · **Ibovespa (fechamento oficial)**: 2026-12-02 · **Dólar (PTAX)**: 2026-12-02 · **Curva de juros**: 2026-12-02 · **O lado (painel de vantagem)**: 2026-12-02
>
> Blocos com datas diferentes é o normal: as bolsas lá fora negociam enquanto a B3 ainda não publicou o boletim do dia, e a PTAX sai no meio da tarde. O que não vale é comparar número de um com número de outro.

## O lado de hoje

> [!example] ⚪ nenhum sinal passou da trava hoje — sem vantagem medível, ficar de fora é a posição
>
> Medido em 1023 pregões (2022-10-26 a 2026-12-02), 4 sinais testados.
>
> **Por que a régua é dura:** testando 4 sinais a 0.05, a chance de um passar por sorte seria ~19%. Por isso a exigência de cada sinal é p < 0.0125, e não os 5% de costume. Sem essa correção o site viraria uma máquina de achar padrão onde não tem.
>
> **Quando nada passa, não operar é a posição.** Isto mede o que aconteceu depois de dias parecidos; o risco é de quem opera.

| sinal | situação | lado | base medida | o que NÃO fazer |
|---|---|---|---|---|
| configuração do dia (bolsa, dólar, juro) | bolsa cai e dólar sobe, juro em queda · Ibovespa -1.15%, dólar +0.41%, juro -1 p.b. | FORA | 88 casos · subiu em 50,0% (± 5,3 p.p.) · p=1,000 | operar a configuração como se ela mandasse: o teste mede o dia seguinte, não a semana |
| tendência (preço contra as médias de 21 e 63 dias) | acima da média de 21 dias · média de 21 abaixo da de 63 | FORA | 169 casos · subiu em 54,4% (± 3,8 p.p.) · p=0,249 | usar isso para o intradia: a medida é de 5 pregões |
| o dólar ainda informa a bolsa? (últimos 126 pregões) | nos últimos 126 pregões, depois de o dólar subir o Ibovespa ficou em -0.092% no dia seguin | FORA | 126 casos · subiu em 46,0% (± 4,5 p.p.) · p=0,373 | tratar o dólar como termômetro da bolsa quando esta medida não passar — o elo clássico nem sempre está ligado |
| o juro informa a bolsa? (últimos 126 pregões) | juro de hoje -1 p.b. | FORA | 126 casos · subiu em 43,7% (± 4,5 p.p.) · p=0,154 | inverter a leitura num dia de Copom ou de leilão do Tesouro: ali o juro reage a evento, não a risco |
| tamanho do dia (volatilidade) | movimento de 1.15% contra 1.01% típicos de 21 dias — dentro do normal | NÃO DÁ LADO · DIMENSIONA | razão 1.14 contra a mediana de 21 dias | nada a ajustar por volatilidade |

## Brasil

**Ibovespa** · fechamento oficial da B3 em 2026-12-02: **172.625** pontos

| | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ibovespa 🔴 | 172.625 pts | -1,15% | -3,21% | 7,14% | 9,69% |
| Dólar (PTAX) 🟢 | R$ 5,5912 | 0,41% | 0,74% | 1,61% | 4,69% |
| DI 2030 🔴 | 13,885% | -0 p.b. | 8 p.b. | 70 p.b. | 69 p.b. |
| Dólar futuro (WDOF27) | 5.623,50 | — | — | — | — |

<small>Ibovespa e DI pela série do MT5 (fecha em 2026-12-02); dólar pela PTAX do Banco Central em 2026-12-02, que é a taxa oficial e não tem salto de rolagem como o futuro contínuo. Juro em pontos-base, não em porcentagem de si mesmo: de 14,00% para 15,00% são 100 p.b., não “+7%”.</small>

**Curva de juros** · 42 vencimentos negociados em 2026-12-02

| 1 ano | 2 anos | 3 anos | 5 anos | 10 anos | inclinação 10a−1a |
|---|---|---|---|---|---|
| 13,61% | 13,60% | 13,76% | 13,96% | 14,07% | **46 p.b.** |

> [!note] A inclinação era de -23 p.b. em 2026-10-15 e está em 46 p.b. — 69 p.b. de mudança.
> 
> **O que isso significa:** curva com inclinação negativa é o mercado pagando mais no curto que no longo, o que costuma acompanhar expectativa de corte de juro à frente. Inclinação positiva é o contrário: prêmio para carregar prazo. A virada de uma para outra não é ajuste fino, é mudança de como o mercado enxerga o risco de prazo.
> 
> *Medido: os dois números e a diferença. Interpretação: o parágrafo acima. O risco de agir é de quem opera.*

> A leitura da curva contra o que os economistas esperam está na página [📉 Juros](/juros).

## Sincronia: Ibovespa, dólar e juro andam juntos?

> [!example] 🟡 **bolsa cai e dólar sobe, juro em queda** em 2026-12-02
>
> Ibovespa -1,15% · dólar +0,41% · juro -0 p.b.
>
> Nos últimos 21 pregões, **10 de 21** dias tiveram os três em configuração coerente.

| par | correlação (postos) | percentil histórico | Pearson | sem o dia mais influente |
|---|---|---|---|---|
| Ibovespa × dólar | **-0.438** | 52 | -0.433 | -0.171 ⚠️ |
| Ibovespa × juro | **-0.624** | 37 | -0.72 | -0.581 |

<small>⚠️ marca o par em que **um único dia carrega o número**: tirando aquele dia da janela, a correlação muda de patamar. Por isso o valor principal é o de postos (Spearman), que resiste a um ponto fora da curva, e o percentil é calculado contra ele. Vender “sincronia histórica” que na verdade é um pregão isolado seria estatística com cara de manchete.</small>

> [!note] Desde 2026-10-26 (25 pregões): Ibovespa × dólar **-0.345** · Ibovespa × juro **-0.675**.
> 
> reeleição: Ibovespa -13,88%, dólar +8,8%, curva de DI +~260 p.b. em um dia, com circuit breaker.
> 
> **Para quem opera:** quando o elo com o dólar está fraco, usar o dólar como termômetro da bolsa é usar um termômetro desligado. O par com correlação mais forte é o que está mandando no período.

## Internacional

**Os que leem o mundo primeiro** — ouro, petróleo, cobre, dólar index e juro dos Estados Unidos.

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Ouro 🟢 | 3.789,50 US$/oz | 2,99% | 3,37% | -12,71% | -10,15% |
| Cobre 🟢 | 5,69 US$/lb | 1,85% | 4,22% | 1,11% | 6,11% |
| Petróleo Brent 🔴 | 90,98 US$/bbl | -4,56% | -4,89% | 49,52% | 45,59% |
| Dollar Index 🟢 | 104,93 pontos | 0,09% | 0,52% | 6,77% | 5,89% |
| Juro EUA 10 anos 🟢 | 5,09 % a.a. | 1 p.b. | 16 p.b. | 92 p.b. | 91 p.b. |

<small>Taxas de juro variam em **pontos-base**, não em porcentagem de si mesmas: um juro que vai de 4,16% a 5,10% subiu 94 p.b.; dizer “+22%” seria tecnicamente verdade e praticamente inútil.</small>

## Commodities, por família

### Metais preciosos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Prata 🟢 | 46,85 US$/oz | 5,92% | 9,17% | -33,19% | -18,91% |
| Ouro 🟢 | 3.789,50 US$/oz | 2,99% | 3,37% | -12,71% | -10,15% |
| Platina 🟢 | 1.353,80 US$/oz | 2,37% | 4,13% | -33,46% | -18,20% |
| Paládio 🔴 | 955,00 US$/oz | -0,75% | 9,04% | -41,38% | -35,63% |

### Metais industriais

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aço laminado 🟢 | 1.459,00 US$/t | 3,26% | 3,99% | 56,04% | 60,68% |
| Cobre 🟢 | 5,69 US$/lb | 1,85% | 4,22% | 1,11% | 6,11% |
| Alumínio 🔴 | 2.843,00 US$/t | -0,98% | 0,57% | -2,18% | 0,20% |
| Minério de ferro 🟢 | 91,95 US$/t | 0,73% | 1,37% | -14,17% | -14,26% |

### Energia

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Petróleo Brent 🔴 | 90,98 US$/bbl | -4,56% | -4,89% | 49,52% | 45,59% |
| Óleo de aquecimento 🔴 | 3,64 US$/gal | -3,31% | -0,19% | 71,60% | 58,34% |
| Petróleo WTI 🔴 | 85,34 US$/bbl | -1,90% | 3,57% | 48,62% | 44,94% |
| Gasolina 🔴 | 2,54 US$/gal | -1,51% | 4,18% | 48,70% | 41,04% |
| Gás natural 🟢 | 3,56 US$/MMBtu | 0,17% | 5,17% | -3,47% | -27,57% |

### Grãos

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Aveia 🟢 | 380,50 ¢/bu | 5,18% | 7,56% | 25,79% | 32,35% |
| Trigo 🟢 | 592,75 ¢/bu | 5,00% | 5,75% | 16,91% | 10,59% |
| Farelo de soja 🔴 | 353,00 US$/t | -3,50% | -3,18% | 19,86% | 16,27% |
| Milho 🟢 | 461,50 ¢/bu | 2,78% | 4,77% | 4,83% | 5,79% |
| Soja 🔴 | 1.262,00 ¢/bu | -0,88% | 0,08% | 22,46% | 15,38% |
| Óleo de soja 🔴 | 60,16 ¢/lb | -0,13% | 2,93% | 25,15% | 18,19% |
| Arroz 🟢 | 18,73 US$/cwt | 0,05% | 0,92% | 95,21% | 84,62% |

### Softs

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suco de laranja 🔴 | 130,15 ¢/lb | -3,88% | 6,38% | -36,57% | -14,99% |
| Algodão 🟢 | 88,36 ¢/lb | 2,34% | 7,81% | 37,48% | 42,79% |
| Café arábica 🟢 | 272,95 ¢/lb | 0,96% | 0,09% | -21,73% | -31,08% |
| Açúcar 🟢 | 18,22 ¢/lb | 0,55% | -2,46% | 21,39% | 22,94% |
| Cacau 🟢 | 5.353,00 US$/t | 0,54% | 5,50% | -11,74% | -5,22% |

### Proteína

| ativo | último | dia | mês | ano | 360 dias |
|---|---|---|---|---|---|
| Suíno (EUA) 🟢 | 53,35 ¢/lb | 0,90% | 1,19% | -37,31% | -35,18% |
| Boi gordo (EUA) 🔴 | 219,25 ¢/lb | -0,36% | -1,90% | -5,50% | -3,55% |
| Bezerro (EUA) 🔴 | 324,60 ¢/lb | -0,25% | -1,06% | -7,32% | -3,29% |

> As agrícolas negociadas **na B3**, com a curva e o que ela diz, estão na página [🌾 Agro](/agro). Aqui é o preço lá fora, que é o que chega antes.

## Índices da B3

Os índices publicados pela B3 no pregão de **02/12/2026**, na ordem do que mais subiu ao que mais caiu no dia. Boletim coletado no acervo em **03/12/2026 06:30** · 33 índices.

| índice | fechamento | no dia | intradiário | mínimo | máximo |
|---|---|---|---|---|---|
| IFIL 🟢 | 1.597 | 0,13% | 0,06% | 1.587 | 1.599 |
| IFIX 🟢 | 3.617 | 0,06% | -0,03% | 3.597 | 3.622 |
| BDRX 🔴 | 28.269 | -0,43% | -0,96% | 28.116 | 28.605 |
| UTILITIES 🔴 | 18.912 | -0,67% | -0,68% | 18.879 | 19.108 |
| IEE 🔴 | 129.976 | -0,71% | -0,71% | 129.976 | 131.487 |
| MIDLARGE CAP 🔴 | 3.565 | -1,00% | -1,03% | 3.565 | 3.611 |
| INDX 🔴 | 30.632 | -1,00% | -1,00% | 30.632 | 31.039 |
| IBRX50 🔴 | 29.149 | -1,03% | -1,01% | 29.149 | 29.522 |
| IBEE 🔴 | 4.905 | -1,05% | -1,11% | 4.904 | 4.967 |
| IBRX100 🔴 | 72.608 | -1,13% | -1,14% | 72.608 | 73.603 |
| IGC 🔴 | 26.664 | -1,13% | -1,14% | 26.664 | 27.029 |
| IBEW 🔴 | 1.463 | -1,15% | -1,15% | 1.463 | 1.482 |
| IBOVESPA 🔴 | 172.625 | -1,15% | -1,15% | 172.625 | 174.985 |
| IGNM 🔴 | 4.544 | -1,15% | -1,15% | 4.544 | 4.603 |
| IBRASIL 🔴 | 6.747 | -1,16% | -1,16% | 6.747 | 6.841 |
| IBLV 🔴 | 1.345 | -1,18% | -1,18% | 1.345 | 1.364 |
| ITAG 🔴 | 37.183 | -1,22% | -1,22% | 37.183 | 37.729 |
| IGC TRADE 🔴 | 7.666 | -1,24% | -1,24% | 7.666 | 7.779 |
| IBEP 🔴 | 1.712 | -1,27% | -1,27% | 1.712 | 1.736 |
| IBOV SD TR 🔴 | 1.954 | -1,41% | -1,41% | 1.954 | 1.982 |
| I DIVIDENDOS 🔴 | 12.118 | -1,42% | -1,42% | 12.118 | 12.300 |
| ISE 🔴 | 4.242 | -1,51% | -1,51% | 4.237 | 4.308 |
| IDIVERSA B3 🔴 | 1.483 | -1,59% | -1,59% | 1.483 | 1.508 |
| IVBX2 🔴 | 18.565 | -1,64% | -1,65% | 18.565 | 18.877 |
| AGFS 🔴 | 1.421 | -1,80% | -1,80% | 1.419 | 1.450 |
| ICO2 🔴 | 3.125 | -1,82% | -1,82% | 3.121 | 3.183 |
| IFINANCEIRO 🔴 | 17.710 | -1,91% | -1,91% | 17.669 | 18.069 |
| SMALL CAP 🔴 | 2.154 | -2,09% | -2,09% | 2.146 | 2.201 |
| ICONSUMO 🔴 | 2.798 | -2,10% | -2,10% | 2.792 | 2.859 |
| IMOBILIARIO 🔴 | 1.206 | -2,66% | -2,66% | 1.203 | 1.240 |
| GPTW 🔴 | 1.327 | -2,71% | -2,71% | 1.327 | 1.365 |
| IMATBASICOS 🔴 | 6.008 | -2,92% | -2,94% | 6.007 | 6.208 |
| IBHB 🔴 | 1.800 | -4,00% | -4,00% | 1.798 | 1.876 |

<small><b>no dia</b> é o fechamento contra o fechamento do pregão anterior (01/12/2026) — a convenção de mercado, e a conta com que qualquer outra fonte vai ser comparada. <b>intradiário</b> é o fechamento contra a abertura do próprio pregão, que é a conta que o boletim da B3 permite direto e que <b>descarta o gap de abertura</b>. As duas aparecem porque a diferença entre elas é o gap, e gap é informação.</small>

## Fluxo: quem subiu, quem caiu e quanto custa ficar vendido

> [!note] De que pregão é cada número deste bloco
>
> Rankings e mais negociadas: **nossa base até 17/11**. Oscilação do dia, aluguel, termo e opções: **BDI de 02/12**. Os dois pregões são diferentes de propósito — o BDI sai depois do nosso fechamento.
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
| **BOVA11** | R$ 23.163.533.064 | 0,56% a.a. <small>718 ctr</small> | hoje |
| **PETR4** | R$ 11.431.216.337 | 0,40% a.a. <small>93 ctr</small> | hoje |
| **VALE3** | R$ 9.338.730.407 | 0,04% a.a. <small>2.823 ctr</small> | hoje |
| **ITUB4** | R$ 7.623.070.761 | 0,07% a.a. <small>26 ctr</small> | 30/11 |
| **BBAS3** | R$ 7.064.622.915 | 0,49% a.a. <small>85 ctr</small> | hoje |
| **PETR3** | R$ 6.540.481.406 | 3,60% a.a. <small>1.649 ctr</small> | hoje |
| **BOVV11** | R$ 5.917.329.980 | 0,16% a.a. <small>53 ctr</small> | 01/12 |
| **BBSE3** | R$ 4.927.240.720 | 0,15% a.a. <small>1.921 ctr</small> | hoje |

<small>A taxa é a média dos contratos fechados na sessão, e só aparece com ao menos 20 contratos — abaixo disso é média de quase nada. Quando o dia não tem amostra, vale a última sessão que teve, e a coluna diz qual. O acervo de taxas tem 12 sessões e cresce a cada pregão.</small>

| mais caros de alugar | taxa | posição | movimento no acervo |
|---|---|---|---|
| **CSNA3** | 48,73% a.a. | R$ 23.779.396 | subindo · 31,4% → 48,7% desde 16/11 |
| **CMIN3** | 41,10% a.a. | R$ 79.026.964 | caindo · 50,4% → 41,1% desde 16/11 |
| **BHIA3** | 40,56% a.a. | R$ 6.191.194 | caindo · 41,0% → 40,6% desde 16/11 |
| **BEEF3** | 39,02% a.a. | R$ 2.939.033 | subindo · 3,1% → 39,0% desde 16/11 |
| **INTB3** | 29,17% a.a. | R$ 5.533.721 | subindo · 27,1% → 29,2% desde 16/11 |
| **OPCT3** | 27,00% a.a. | R$ 2.558.829 | caindo · 37,1% → 27,0% desde 16/11 |
| **PCAR3** | 26,33% a.a. | R$ 9.746.372 | subindo · 4,5% → 26,3% desde 16/11 |
| **CSMG3** | 22,16% a.a. | R$ 212.560.808 | subindo · 0,5% → 22,2% desde 16/11 |

<small>Taxa alta e subindo é o mercado cobrando caro para emprestar o papel. Pode ser demanda de quem quer vender a descoberto, pode ser oferta minguando — a tabela mede o custo, não o motivo.</small>

### Mercado a termo

| papel | empresa | prazos | prazo médio | quantidade |
|---|---|---|---|---|
| **MRVE3** <small>ação</small> | MRV | 2 | 178d | 4.364.400 |
| **LJQQ3** <small>ação</small> | QUERO-QUERO | 1 | 119d | 1.412.500 |
| **AUAU3** <small>ação</small> | PETZCOBASI | 1 | 119d | 900.000 |
| **BBAS3** <small>ação</small> | BRASIL | 4 | 87d | 525.500 |
| **QUAL3** <small>ação</small> | QUALICORP | 1 | 180d | 500.000 |
| **SBFG3** <small>ação</small> | GRUPO SBF | 1 | 121d | 400.000 |
| **XINA11** <small>ETF/FII</small> | XPETFCHINA | 4 | 338d | 355.897 |
| **TEND3** <small>ação</small> | TENDA | 2 | 121d | 340.600 |

<small>80 papéis em 135 linhas do boletim: a B3 publica uma linha por papel E prazo, então somar sem agregar mostra o mesmo papel várias vezes e nenhuma delas é o tamanho da posição.</small>

## O que o dólar futuro cobra

*Boletim da B3 de 2026-12-02.*

O futuro de dólar é sempre mais caro que o à vista, e isso **não é opinião do mercado sobre o dólar** — é juro. Quem vende dólar para a frente fica com reais rendendo CDI e abre mão de dólares rendendo juro americano; a diferença entra no preço. Esse pedaço se chama carrego, e dá para medir exatamente.

### O carrego, medido entre dois vencimentos

| | vencimento | ajuste | dias úteis | contratos |
|---|---|---|---|---|
| curto | `WDOF27` | 5.605,017 | 21 | 2.299.946 |
| longo | `WDOG27` | 5.637,673 | 41 | 2.722 |

Entre os dois vão **20 dias úteis**, e o mercado cobra **+0,583%** para atravessar esse pedaço — **+0,0291% por dia útil**, ou **+7,59% ao ano**.

Os dois ajustes saem do mesmo boletim, no mesmo instante, então essa inclinação é carrego limpo: não tem hora do relógio dentro.

### A conferência que o número tem de passar

A curva de DI diz que o juro em reais nessa mesma janela é **+13,68% ao ano**. Tirando o carrego, sobra o juro em dólar implícito: **+5,66% ao ano**.

A B3 publica o cupom cambial dela nos vencimentos longos: `DDIZ27` +6,03% · `DDIF28` +6,08% · `DDIJ28` +6,16%. São duas curvas que não se falam — uma deduzida do dólar com o DI, outra negociada direto — e elas ficam a **0,4 ponto percentual** uma da outra, dentro da tolerância de 3 pontos que este bloco usa. Não é o mesmo número, e nem deveria ser: os vértices do DDI são de prazo bem maior que a janela medida aqui. O que a conferência garante é que não há erro de ordem de grandeza — se um dia elas se afastarem muito, o bloco avisa em vez de publicar.

### Por que a diferença entre o futuro e a PTAX engana

| ajuste do `WDOF27` contra a PTAX | **+0,247%** |
|---|---|
| carrego de verdade, nos 21 dias úteis que faltam para o vencimento | +0,612% |
| **sobra, que não é carrego** | **-0,365%** |

A sobra não é o mercado apostando em alta do dólar. A PTAX é fixada por volta das 13h; o ajuste do futuro sai no fechamento. São cinco horas de pregão entre uma medida e outra, e tudo que o dólar andou nesse intervalo aparece como se fosse prêmio.

### Onde pode estar a vantagem, e o que não fazer

- **O carrego é previsível; o resto não.** Quem opera dólar futuro comprado paga esse carrego todo dia, chova ou faça sol. Num carrego de +0,0291% ao dia útil, uma posição parada por um mês já começa com essa conta contra. Posição comprada em dólar precisa de movimento maior que o carrego só para empatar.
- **Carrego subindo é juro mudando, não dólar mudando.** Se esta inclinação se abrir sem que a curva de DI se mexa, a conta não fecha e vale desconfiar do dado antes de desconfiar do mercado.
- **Não leia a diferença entre futuro e PTAX como sinal.** É quase toda relógio, como a tabela acima mostra. Quem conclui “o mercado está apostando no dólar” a partir daqueles dois números está lendo o calendário.
- **Não compare número de dias corridos com dias úteis.** O carrego corre em dias úteis (252), o juro americano em dias corridos (360). Misturar os dois erra por vários por cento ao ano.

<small>Leitura de risco a partir de dado público da B3, não recomendação. Quem monta a posição carrega o risco.</small>

## Anomalias do dia

| ativo | movimento | desvio | onde |
|---|---|---|---|
| **Aço laminado** | 3,26% | z 4,0 | internacional |
| **Farelo de soja** | -3,50% | z -2,6 | internacional |
| **Trigo** | 5,00% | z 2,7 | internacional |
| **PALL (Paládio)** | volume 1,91× a mediana | acima do normal | fluxo de ETF |
| **CPER (Cobre)** | volume 0,44× a mediana | abaixo do normal | fluxo de ETF |
| **DBA (Agrícolas)** | volume 0,38× a mediana | abaixo do normal | fluxo de ETF |
| **DIA (Dow Jones)** | volume 0,49× a mediana | abaixo do normal | fluxo de ETF |
| **BEEF3 · aluguel** | 3,1% → 39,0% a.a. | 12,5× em 12 pregões | custo de ficar vendido |
| **PCAR3 · aluguel** | 4,5% → 26,3% a.a. | 5,9× em 12 pregões | custo de ficar vendido |
| **CSMG3 · aluguel** | 0,5% → 22,2% a.a. | 48,2× em 12 pregões | custo de ficar vendido |

<small>O desvio é medido contra a mediana e o MAD dos últimos 252 pregões, não contra o desvio-padrão: um único dia extremo — como 26/10/2026 — infla o desvio-padrão a ponto de nenhum dia normal mais parecer anômalo, e o alerta ficaria cego justamente depois de um susto.</small>

---

## De onde vem cada número, e de quando

| bloco | fonte | coletado |
|---|---|---|
| Internacional e commodities | Yahoo Finance · atraso de ~15 min, cotação revisável | 03/12 às 13:15 |
| Ibovespa (fechamento) | B3 · Boletim Diário do Mercado | 03/12 às 13:15 |
| Dólar | Banco Central · PTAX de venda (série SGS 1) | 03/12 às 13:15 |
| Curva de juros | B3 · boletim, 43 vencimentos de DI1 | 03/12 às 13:15 |
| Índices da B3 | B3 · acervo diário de índices | 03/12/2026 06:30 |
| Fluxo: rankings, aluguel e termo | B3 · Boletim Diário + nossa base COTAHIST ajustada | 03/12 às 06:31 |
| O lado | medido sobre o painel do próprio site | 03/12 às 13:15 |

Os horários em que cada página do site atualiza estão em [🕐 Quando este site atualiza](/horarios).

> [!warning] O que esta página não decide por você
>
> Os números acima são medição. O que fazer com eles é leitura de risco,
> e o risco é de quem opera. Quando nenhuma vantagem passa das travas,
> a página diz isso em vez de inventar convicção — e ficar de fora
> também é posição.

