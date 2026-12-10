---
title: "📚 Metodologia"
date: 2026-12-10
tags: [metodologia]
description: "Como cada módulo do Pêndulo de Mercado funciona e como foi testado"
---

O Pêndulo de Mercado tem quatro módulos. Cada página explica como o módulo funciona, de onde vêm os números e o que foi testado.

| Página | O que tem |
|---|---|
| 🌊 [Sinal IMA](metodologia/crise) | IMA Wavelet (Caetano) e LPPL (Sornette): o que o ζ mede, o que 26 anos de dados mostram, como usar e limites |
| 🧭 [Estados e sinais do IMA intraday](metodologia/estados-do-ima) | Quando acende cada estado (🟢🟡🔴, 🔵🔪, ⏸🔶), em que ordem eles se compõem, os níveis e os avisos, com os limiares e os estudos da última rodada |
| 📈 [Rastreador do IMA de 15 min](metodologia/rastreador-ima) | O que foi testado para seguir tendência com o ζ Topo e o ζ Fundo de 15 min, o que não passou e a regra que foi a teste ao vivo (R5), com o ano a ano contra a taxa de base |
| 📍 [Sinais](metodologia/sinais) | Sinais de topo e fundo (candles de Oliver Velez + RSI, CCI, MACD-V e Bollinger), 🎯 sinais raros de grande fundo e ⚠️ alerta raro de topo |
| 🎯 [Regras de operação](metodologia/regras-de-operacao) | Tendência MME9 e Entradas do método: regras, testes fora da amostra, walk-forward e PBO |
| 🧪 [O que testamos e não passou](metodologia/o-que-nao-passou) | Venda (mesmo só em mercado de baixa), radar de grande queda como compra, harami, envelope do Nadaraya e outros |

**Como os testes foram feitos.** Ibovespa 2000–2026, candle fechado, custo de 0,05% por operação. Sempre que possível: regras escolhidas só com uma parte do histórico e conferidas na outra (2001–2013 × 2014–2026), walk-forward (escolher pelo passado e operar o ano seguinte), PBO (probabilidade de overfitting) e comparação com Ibovespas embaralhados (o mesmo teste num mercado sem estrutura). A partir de 23/10/2026 as regras ficaram congeladas e o site mostra um **placar ao vivo** — o único resultado sem nenhum ajuste ao histórico.

> [!quote]- Aviso
> Conteúdo educacional. Não constitui recomendação de investimento.
