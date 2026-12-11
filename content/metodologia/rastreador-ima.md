---
title: "📈 Rastreador do IMA de 15 min"
date: 2026-12-11
tags: [metodologia]
description: "O que foi testado para seguir tendência com o ζ de 15 min e a regra que foi a teste ao vivo"
---

*Atualizado em 11/12/2026 às 17h45. Ano a ano e risco lidos do estudo `candidato_f90_v1.csv` (rodado em 09/12/2026 às 08h35); situação ao vivo do `entradas.json`. Pontos de WIN, já com 15 pontos de custo por operação (ida e volta); R$ 0,20 por ponto por contrato.*

## 📈 +34.529 pontos de WIN em 152 operações

De 16/11/2021 a 08/12/2026, comprando quando o **ζ Fundo de 15 min cruza 90%** e saindo quando o **ζ Topo cruza 45%** ou depois de 132 velas. Lucro em **5 de 6 anos**; as **18 de 18 variantes vizinhas** (entrada em 85% ou 90%, saída em 40%, 45% ou 50%, três prazos) também lucraram.

## Onde está a vantagem, e o que não fazer

- **Lado:** a vantagem medida no 15 min está na **COMPRA depois de um recuo muito esticado** (ζ Fundo ≥ 90%), segurando até o repique chegar (ζ Topo em 45%). No estudo de 09/12/2026, foi a única família de regras que ganhou com o mercado caindo (2021–2024) e subindo (2025–2026).
- **Não fazer:** vender a descoberto pelo ζ Topo ou pelo ζ Fundo de 15 min (nenhuma venda passou); pôr stop curto nesta regra (todo stop testado piorou); tratar o ζ Topo alto, sozinho, como sinal de venda.
- **Cuidado:** contra a taxa de base o teste deu t 0,37. Parte do ganho pode ser só a alta do período. Por isso a regra está **em teste ao vivo**, não no ranking.

## A regra em operação (R5 · 15 min · IMA ζ Fundo 90%)

| | |
|---|---|
| Entrada | o ζ Fundo de 15 min cruza 90% no fechamento da vela → compra de WIN na abertura da vela seguinte |
| Saída | o ζ Topo cruza 45% no fechamento de uma vela, ou ao completar 132 velas (cerca de 4 pregões) |
| Stop | **nenhum** (ver abaixo) |
| Posição | uma por vez; aviso no Telegram na entrada e na saída |

**Situação na última vela lida (11/12/2026 às 17:30):** — **fora**: espera o ζ Fundo de 15 min cruzar 90%

**Placar ao vivo:** 0 operação(ões) encerrada(s) desde 09/12/2026, 0 com lucro, soma +0,0%.

## Ano a ano, contra a taxa de base

| Ano | Ops | Líquido | Por operação | Taxa de base | Excesso |
|---|---|---|---|---|---|
| 2021 | 5 | +3.908 | +782 | −287 | +1.084 |
| 2022 | 28 | −2.827 | −101 | −89 | +3 |
| 2023 | 30 | +14.519 | +484 | +142 | +357 |
| 2024 | 34 | +8.178 | +241 | −224 | +479 |
| 2025 | 28 | +8.025 | +287 | +294 | +7 |
| 2026 | 27 | +2.726 | +101 | −141 | +257 |

**Taxa de base** = o que a mesma posição comprada rendeu, pelo mesmo número de velas, entrando numa vela qualquer do mesmo ano (tira a alta ou a queda do ano). **Excesso** = o resultado bruto menos a taxa de base. 2021 tem só nov–dez; o último ano vai até a data do estudo.

## O risco, em números

| | Pontos | Por contrato |
|---|---|---|
| Ganho médio (65% das operações) | +1.441 | R$ 288 |
| Perda média | −2.039 | R$ −408 |
| Pior operação | −10.869 | R$ −2.174 |
| Maior rebaixamento | −16.114 | R$ −3.223 |
| Lucro por ano | +6.824 | R$ 1.365 |

**Medido:** a regra acerta 65% das vezes, mas **a perda média é maior que o ganho médio** (0,71 vez); o resultado vem da frequência, não do tamanho. A pior operação, sozinha, equivale a 67% do maior rebaixamento.
**Interpretação:** para o rebaixamento medido ser 20% do capital, seriam cerca de R$ 16.114 por contrato; o lucro medido daria perto de 8% ao ano sobre isso. O risco é de quem opera.

## Stop e filtro (medido em 09/12/2026)

- **Stop de preço** (de 300 a 3.000 pontos): todos pioraram. O lucro caiu para 11 a 21 mil pontos e o rebaixamento ficou entre 15 e 20 mil, pior ou igual ao sem stop. Só o stop de 600 deixou o ganho médio maior que a perda média (2,01 vezes), mas com metade do lucro.
- **Filtro da média** (só comprar com o preço acima da média de 252 velas, ou só abaixo): não melhorou o resultado.

## O que foi testado no 15 min e não passou (medido entre 07 e 09/12/2026)

| Teste | Resultado |
|---|---|
| **Busca de limiares** (11 mil regras: entrada e saída por qualquer nível do ζ Topo e do ζ Fundo, e prazos) | Sem vantagem: a melhor região não superou o sinal embaralhado no tempo (placebo) e a ordem treino × teste não se manteve (correlação −0,07). As compras escolhidas no treino deram t de 0,37, 0,17 e 0,06 no teste; as vendas perderam |
| **Distância à média como tendência, gatilho pelo ζ** (50 mil regras) | Venceu o placebo no treino, mas a ordem não se manteve (correlação −0,33) e as escolhidas perderam no teste |
| **Leitura pelo lucro total** (não pela taxa de acerto) | As 10 compras de maior lucro no treino ganharam também no teste (mediana +153 pontos por operação, contra +78 de uma regra qualquer). Delas veio a R5 |

**Método:** escolha só em 2021–2024 (treino), 2025–2026 (teste) olhado uma vez; rolagem do WIN pelo calendário da B3, dias com salto suspeito fora; placebo = o mesmo sinal deslocado no tempo. Os achados do IMA **diário** estão em [O que testamos e não passou](metodologia/o-que-nao-passou).

*Leitura educacional do método, não é recomendação; o risco é de quem opera.*

> [!quote]- Aviso
> Conteúdo educacional. Não constitui recomendação de investimento.
