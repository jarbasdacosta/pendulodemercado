import test, { describe } from "node:test"
import assert from "node:assert"

import { decidirPagina } from "./intraday-decisao"

// Importa a funcao DE VERDADE, nao uma copia. O search.test.ts ao lado copia o
// codigo para dentro do teste, e teste de copia nao protege o original: a copia
// segue certa enquanto o que roda apodrece.
//
// Os quatro slugs abaixo sao os que o item da FILA nomeou, e o primeiro e o que
// quebrou em 26/11/2026 (ARMADILHAS, Parte 32).

describe("decisao da auto-atualizacao do intraday", () => {
  test("O CASO QUE QUEBROU: o indice liga", () => {
    const d = decidirPagina("intraday/index")
    assert.equal(d.liga, true, "o indice e a pagina que fica aberta no pregao")
    assert.equal(d.ehIndice, true)
    assert.equal(d.dia, "", "o indice nao tem dia fixo: recebe o pregao novo")
  })

  test("a pagina datada liga, e sabe o dia dela", () => {
    const d = decidirPagina("intraday/2026-11-26")
    assert.equal(d.liga, true)
    assert.equal(d.ehIndice, false)
    assert.equal(d.dia, "2026-11-26")
  })

  test("o slug antigo com hora junto liga, e o dia sao os dez primeiros", () => {
    const d = decidirPagina("intraday/2026-04-20-1351")
    assert.equal(d.liga, true)
    assert.equal(d.dia, "2026-04-20")
  })

  test("o diario NAO liga: nao e pagina de intraday", () => {
    const d = decidirPagina("diario/2026-11-26")
    assert.equal(d.liga, false)
    assert.equal(d.motivo, "", "fora do intraday nao ha o que avisar na caixa")
  })

  test("intraday/ sem cauda tambem e o indice", () => {
    const d = decidirPagina("intraday/")
    assert.equal(d.liga, true)
    assert.equal(d.ehIndice, true)
  })

  test("pagina de intraday que nao e dia nem indice nao liga, e diz por que", () => {
    const d = decidirPagina("intraday/sobre")
    assert.equal(d.liga, false)
    assert.ok(d.motivo.length > 0, "a caixa tem de dizer por que esta parada")
  })

  test("limite conhecido: a regua e de forma, nao de calendario", () => {
    // 13 nao e mes. A regua so confere o FORMATO, e isto esta aqui para que a
    // escolha seja visivel em vez de virar surpresa: uma pagina assim ligaria,
    // e no primeiro olhar diria "pregao encerrado", porque o dia nunca bate.
    const d = decidirPagina("intraday/2026-13-45")
    assert.equal(d.liga, true)
    assert.equal(d.dia, "2026-13-45")
  })
})
