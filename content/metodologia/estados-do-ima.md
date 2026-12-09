---
title: "🧭 Estados e sinais do IMA intraday"
date: 2026-12-09
tags: [metodologia]
description: "Quando acende cada estado e sinal do IMA intraday e como eles se compõem"
---

*Atualizado em 09/12/2026 às 11h15. Limiares lidos do `calibracao.json` e do código; estudos da rodada intraday de 09/12/2026 às 11h15. Esta página é refeita a cada rodada, então nenhum número aqui fica velho.*

O IMA intraday lê candles de 15 minutos do Ibovespa. O IMA diário usa as mesmas regras sobre pregões, com estudos de 20 pregões, e tem a sua página.

## 1. O motor: dois números por barra

A cada candle de 15 minutos fechado (Clear/MT5; na falta, Yahoo com cerca de 45 min de atraso), o motor pega as **últimas 252 barras** (cerca de 7,6 pregões), tira da série uma **tendência exponencial** e uma **senóide de período livre**, aplica a wavelet "chapéu mexicano" em 32 escalas sobre o que sobra e olha só a **borda direita** (as últimas 4 colunas, 128 coeficientes):

- **ζ Topo** — fração dos coeficientes acima de +0,8σ: o preço esticado **acima** da curva em muitas escalas;
- **ζ Fundo** — fração abaixo de −0,8σ: o preço esticado **abaixo** da curva.

Ao lado, sem entrar no motor, a **distância à média**: o preço contra a média móvel de 252 barras, com o percentil. É ela que decide os dois estados da seção 4. O LPPL (bolha e antibolha) é leitura à parte: peso 0% no risco.

## 2. A zona do topo

O **risco** é o ζ Topo. A zona tem histerese: entra num nível e só sai abaixo de outro.

| Zona | Entra quando o ζ Topo | Sai quando cai abaixo de |
|---|---|---|
| 🟢 VERDE | — | — |
| 🟡 AMARELO | ≥ 60% | 45% |
| 🔴 VERMELHO | ≥ 90% | 75% |

Essa zona só enxerga o ζ Topo; o ζ Fundo não entra nela.

## 3. O polo do fundo

| Estado | Acende quando |
|---|---|
| 🔪 FACA CAINDO | ζ Fundo ≥ 90% |
| 🔵 ESTICADO P/ BAIXO | ζ Fundo ≥ 60% |

Existe desde 26/10/2026, quando um pregão de −17% saiu "VERDE" com o ζ Fundo em 95%.

## 4. Os dois estados da distância à média

| Estado | Acende quando | O que diz |
|---|---|---|
| ⏸ PÓS-QUEDA | 🟡/🔴 com o preço ≤ média | A queda parou acima da curva do ajuste. **Não é topo**: o preço não subiu. |
| 🔶 ALTA PAROU | ζ Fundo ≥ 60% com o preço > média | Não há queda forte. **Também não é região de compra.** |

**⏸ PÓS-QUEDA** — Medido desde 05/11/2021 até 08/12/2026, 2 pregões depois da entrada no VERMELHO: o IBOV caiu 1% ou mais em 23 de 59 casos com o preço abaixo da média e em 50 de 120 com o preço acima; numa barra qualquer, em 43% das vezes. Os números ficam perto da base: não há vantagem medida para nenhum lado. É leitura de risco, e o risco é de quem opera.

**🔶 ALTA PAROU** — Medido desde 05/11/2021 até 08/12/2026, 2 pregões depois de o ζ Fundo passar de 60% com o preço acima da média: o IBOV caiu 1% ou mais em 75 de 161 casos e subiu 1% ou mais em 72; numa barra qualquer, caiu em 43% e subiu em 46% das vezes. Os números ficam perto da base: não há vantagem medida para nenhum lado. É leitura de risco, e o risco é de quem opera.

Por que existem: a senóide do ajuste acompanha uma queda (ou uma alta) e continua na mesma direção depois dela; o preço que só parou passa a parecer "esticado" para o lado oposto. Medido em 08/12/2026: VERMELHO de 99% com o IBOV de lado, 2,9% abaixo da média. Os dois estados descrevem o que o preço fez; os estudos acima dizem, ao lado da taxa de base, se algum deles antecedeu queda ou alta mais vezes que uma barra qualquer.

## 5. Quando mais de um acende

O título e o semáforo mostram um estado só, nesta ordem:

1. **🔶 ALTA PAROU**
2. **🔪 FACA CAINDO** — queda em andamento é fato medido, não previsão
3. **⏸ PÓS-QUEDA**, ou **🔴 VERMELHO / 🟡 AMARELO**
4. **🔵 ESTICADO P/ BAIXO**
5. **🟢 VERDE**

Além do título:

- **Régua pânico ↔ euforia** — o ponteiro fica em ζ Topo − ζ Fundo. Com os dois abaixo de 20%, ela se declara "sem leitura", em vez de apontar o meio. No ⏸ e no 🔶, avisa que o ponteiro está ali só pela curva do ajuste.
- **A sessão manda no título** — se o Ibovespa varia 4% ou mais no dia, o título vira "🔻 Queda forte na sessão" ou "🔺 Alta forte na sessão", qualquer que seja o ζ.

## 6. Níveis alto e extremo

Avisos à parte da zona, quando um número **sobe** de nível:

| Leitura | Nível alto ≥ |
|---|---|
| ζ Topo | 60% (🟡) · extremo ≥ 90% (🔴) |
| ζ Fundo | 60% (🔵) · extremo ≥ 90% (🔪) |
| LPPL bolha | 30% (🫧) · extremo ≥ 50% (🫧🔴) |
| LPPL antibolha | 30% (🫧) · extremo ≥ 50% (🫧🔵) |

## 7. Avisos e registros

- **Telegram e e-mail** quando a zona muda (no pós-queda, o cabeçalho diz "VERMELHO pós-queda"); aviso de nível quando um número sobe de nível.
- **Linha do Tempo** registra cada mudança de zona e cada nível que sobe.
- **Frescor** — com a última barra velha demais (padrão: 45 min), a rodada não publica nada.

## 8. O que é do diário

Os eventos 🚀 FORÇA, 📉 DESINFLA, 🔪 FACA e 🌱 FUNDO se desfazendo são do IMA diário (janela de 20 pregões). No intraday aparecem só como **"Viés do diário"**, no topo do Telegram.

## 9. O multi-ativo

O mesmo motor e as mesmas regras em cada papel, com a distância à média de cada um. A **tensão** é a fração de papéis fora do 🟢, sem contar ⏸ e 🔶: acima de 50% é confirmação cruzada; abaixo de 30%, mercado tranquilo.

> [!quote]- Aviso
> Conteúdo educacional. Não constitui recomendação de investimento.
