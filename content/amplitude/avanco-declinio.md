---
title: "📈 Avanço e declínio"
date: 2026-12-11
pregao: 2026-12-10
description: "Linha de avanço e declínio do Ibovespa: ações que subiram menos as que caíram, acumulado"
tags: [amplitude]
---

*Atualizado 11/12/2026 19:04 · fechamento de 10/12/2026 · Ibovespa: reserva ibov_diario.csv, último pregão 10/12/2026.*

> [!warning] O Ibovespa desta página veio da reserva ibov_diario.csv, último pregão 10/12/2026, não do Yahoo — a série pode estar um pregão atrás do que o resto do site mostra.

Em cada pregão, conta quantas ações da carteira do Ibovespa **subiram** e quantas **caíram**. O saldo do dia (subiram − caíram) é somado dia após dia: essa é a **linha de avanço e declínio**. Ela mostra se a alta do índice é de muitas ações ou só de algumas grandes. **Divergência:** o Ibovespa faz um **topo maior** que o topo anterior e a linha, nesse topo, fica **abaixo** do pico que tinha no topo anterior — a alta está ficando estreita.

> [!danger] ⚠ **Divergência confirmada em 26/10/2026** — topo de 209.067 (09/10) acima do topo de 14/04, com a linha 188 abaixo.
> 10/12/2026: 8 subiram · 68 caíram · saldo **-60**

![Linha de avanço e declínio](graficos/linha_ad_20261210.png)

## Topos maiores e a linha

Um topo só conta quando o Ibovespa cai 5% a partir dele (até lá, está "em formação"). Cada topo é comparado com o maior topo dos 12 meses anteriores.

| Topo do Ibovespa | Topo superado | Linha × pico anterior | Confirmado em | Queda depois (do topo) |
|---|---|---|---|---|
| 09/10/2026 · 209.067 | 14/04/2026 · 198.657 | -188 ⚠ divergência | 26/10/2026 | -22% |
| 14/04/2026 · 198.657 | 24/02/2026 · 191.490 | -17 ⚠ divergência | 28/04/2026 | -17% |
| 24/02/2026 · 191.490 | 04/07/2025 · 141.478 | +1061 ✅ confirmou | 05/03/2026 | -14% |
| 04/07/2025 · 141.478 | 28/08/2024 · 137.344 | -131 ⚠ divergência | 18/07/2025 | -7% |
| 28/08/2024 · 137.344 | 27/12/2023 · 134.194 | -449 ⚠ divergência | 09/10/2024 | -14% |
| 27/12/2023 · 134.194 | 26/07/2023 · 122.560 | -1 ⚠ divergência | 18/01/2024 | -12% |
| 26/07/2023 · 122.560 | 21/10/2022 · 119.929 | +187 ✅ confirmou | 15/08/2023 | -8% |
| 07/06/2021 · 130.776 | 08/01/2021 · 125.077 | -117 ⚠ divergência | 30/07/2021 | -26% |
| 08/01/2021 · 125.077 | 23/01/2020 · 119.528 | -182 ⚠ divergência | 21/01/2021 | -19% |
| 23/01/2020 · 119.528 | 10/07/2019 · 105.817 | +514 ✅ confirmou | 10/02/2020 | -47% |
| 10/07/2019 · 105.817 | 18/03/2019 · 99.994 | +133 ✅ confirmou | 05/08/2019 | -40% |
| 18/03/2019 · 99.994 | 03/12/2018 · 89.820 | +223 ✅ confirmou | 22/03/2019 | -36% |
| 03/12/2018 · 89.820 | 05/11/2018 · 89.598 | +0 ✅ confirmou | 20/12/2018 | -5% |
| 05/11/2018 · 89.598 | 26/02/2018 · 87.653 | -462 ⚠ divergência | 13/11/2018 | -5% |

Desde 2001: **42** topos maiores confirmados · **15** com divergência.

## Últimos pregões

| Data | Subiram | Caíram | Saldo | Linha | Ibovespa |
|---|---|---|---|---|---|
| 10/12/2026 | 8 | 68 | **-60** | 902 | 165.566 |
| 09/12/2026 | 41 | 34 | **+7** | 962 | 168.112 |
| 08/12/2026 | 17 | 57 | **-40** | 955 | 167.726 |
| 07/12/2026 | 22 | 50 | **-28** | 995 | 168.867 |
| 04/12/2026 | 26 | 47 | **-21** | 1.023 | 170.284 |
| 03/12/2026 | 12 | 63 | **-51** | 1.044 | 170.703 |
| 02/12/2026 | 13 | 61 | **-48** | 1.095 | 172.625 |
| 01/12/2026 | 5 | 71 | **-66** | 1.143 | 174.631 |
| 30/11/2026 | 55 | 21 | **+34** | 1.209 | 178.348 |
| 27/11/2026 | 45 | 29 | **+16** | 1.175 | 176.573 |

## 📦 OBV — o volume (só informação)

O **OBV** (*On-Balance Volume*) soma o volume financeiro das ações da carteira nos dias de alta do Ibovespa e subtrai nos dias de queda. A teoria diz o mesmo da linha: topo maior no índice com OBV abaixo do pico anterior = divergência de baixa; fundo menor com OBV acima do vale anterior = divergência de alta.

> [!note] **OBV do índice:** sem topo maior em formação · **OBV agregado** (ação por ação): sem topo maior em formação
> **No teste a divergência do OBV funcionou AO CONTRÁRIO da teoria** — não use como sinal (detalhes abaixo).

![OBV do Ibovespa](graficos/linha_ad_obv_20261210.png)

| OBV no teste (23/10/2026, topo/fundo confirmado por 5%) | O que aconteceu depois | Leitura |
|---|---|---|
| Divergência de **baixa** no topo (OBV do índice) | o Ibovespa **subiu mais**: 20 pregões **+5,5%** e **+5,6%** × −1,1% e −0,7% quando o OBV confirmou; caiu 10%+ em 60 pregões em **0%** × 41% e 29% | ↩ ao contrário, nos dois períodos (só 7 casos) |
| Divergência de **alta** no fundo | **pior** que o fundo confirmado pelo OBV: 60 pregões +3,0% e +10,5% × +14,4% e +14,8% | ↩ ao contrário — o melhor fundo foi o que o volume confirmou |

Uma explicação possível (não testada): no Brasil o volume dispara nos dias de queda forte — isso derruba o OBV e cria falsas divergências no meio de altas que continuam; e o fundo com volume "confirmando" costuma ser a capitulação. Também **não** vale inverter a regra: seria escolhida depois de ver o resultado, com poucos casos.


## O que o teste mostrou (23/10/2026)

Carteiras reconstruídas por liquidez, 2001–2026, treino 2001–2013 × teste 2014–hoje. Resultado medido a partir da **confirmação** do topo (quando ele fica conhecido) — é o que daria para operar.

| Leitura | O que aconteceu depois | Confiança |
|---|---|---|
| ⚠ **Topo a topo** (topo maior no Ibovespa, linha abaixo do pico do topo anterior) | 60 pregões depois **−1,1%** e **−2,3%** × **+7,4%** e **+1,4%** quando a linha confirmou; queda de 10%+ em 60 pregões em **50%** e **38%** × 27% e 17% | 🟡 **indício**: as 10 medidas na mesma direção nos dois períodos, mas só **14 casos** no teste de 23/10/2026 (acaso 8% no treino, 14–34% no teste) |
| Dia de máxima (Ibovespa na máxima de 3, 6 ou 12 meses e a linha não, no mesmo dia) | igual aos outros dias de máxima | ❌ — pega muito atraso de poucos dias no meio da alta |
| Grandes topos (queda de 20%+) | a linha virou antes em metade (2008: em out/2007; 2021: em jul/2020) | — |
| **Divergência de alta nos fundos** (Ibovespa na mínima de 63 pregões e a linha **não**) — 20 casos no treino, 19 no teste | 60 pregões depois: **−3,3%** no treino × **+7,5%** no teste; 20 pregões: −2,7% × +2,9% | ❌ **o sinal inverteu entre os períodos** — dizia uma coisa até 2013 e o contrário depois |
| ⚠ **Fundo confirmado pela linha** (Ibovespa na mínima de 126 pregões **e a linha também**) — 13 e 18 casos | 60 pregões depois: **−6,5%** e **+8,7%**, contra −0,0% e +13,0% da média dos dias de mínima · acaso **9%** e **4%** | 🟡 **o único resultado dos fundos que passou nos dois períodos — e no sentido desfavorável** |

> [!warning] O que isto diz para quem está procurando fundo
>
> O único sinal de fundo que sobreviveu ao teste é **desfavorável**. Quando o Ibovespa faz mínima de 126 pregões **e a linha de avanço e declínio também está na mínima** — a queda é larga, a maioria das ações caindo junto — os 60 pregões seguintes renderam **menos** que a média dos outros fundos, nos dois períodos, com acaso de 9% e 4%. No período bom isso foi +8,7% contra +13,0%; no ruim, −6,5% contra 0,0%.
>
> **Queda larga não marcou fundo: marcou continuação.** O que isto sugere **não** fazer é tratar "todo mundo caindo junto" como capitulação e ponto de entrada — é justamente a configuração que rendeu menos. O que sugere observar é o oposto da teoria clássica: historicamente o melhor fundo foi aquele em que a amplitude **não** acompanhou o índice até o fim.
>
> São 13 e 18 casos, e a comparação é contra a média dos dias de mínima — não contra a divergência. É **indício, não lei**, e o risco é de quem opera.

**Aviso no Telegram** quando uma divergência é **confirmada** (o Ibovespa fecha 5% abaixo do topo), marcado como indício. Topos são raros — o sinal também é: **15 vezes** em **42** topos maiores desde 2001.

## Os grandes topos (Ibovespa caiu 20% ou mais depois)

| Topo do Ibovespa | Queda depois | Pico da linha | A linha virou antes? |
|---|---|---|---|
| 09/10/2026 · 209.067 | — | 24/02/2026 | ⚠ sim. 158 pregões antes |
| 07/06/2021 · 130.776 | -23% | 20/07/2020 | ⚠ sim. 216 pregões antes |
| 23/01/2020 · 119.528 | -47% | 23/01/2020 | — não (confirmou) |
| 26/02/2018 · 87.653 | -20% | 26/02/2018 | — não (confirmou) |
| 02/09/2014 · 61.896 | -24% | 22/10/2013 | ⚠ sim. 211 pregões antes |
| 04/11/2010 · 72.996 | -33% | 04/11/2010 | — não (confirmou) |
| 20/05/2008 · 73.517 | -60% | 09/10/2007 | ⚠ sim. 146 pregões antes |
| 09/05/2006 · 41.979 | -22% | 09/05/2006 | — não (confirmou) |
| 26/01/2004 · 24.350 | -28% | 05/01/2004 | ⚠ sim. 15 pregões antes |

> [!info]- Como é calculado e limites
> - Mesma base da [📊 Amplitude](amplitude/): cotações ajustadas do Yahoo; a carteira de cada época (a atual da B3 e, para o passado, reconstruída por liquidez em janeiro, maio e setembro).
> - Pico da linha num topo = a máxima da linha de 5 pregões antes a 5 depois do topo.
> - Só as ações da carteira do Ibovespa (a linha clássica usa todas as ações da bolsa). Ações que fecharam o capital não têm cotação e ficam de fora. Ação parada no dia (sem variação) não conta.
> - O valor da linha não importa — o que importa é a direção e se ela acompanha os topos do índice.

[📊 Amplitude](amplitude/) · [🌎 Capital estrangeiro](estrangeiros/) · [Sinais](sinais-topo-fundo/)

> [!quote]- Aviso
> Conteúdo educacional. Não constitui recomendação de investimento.