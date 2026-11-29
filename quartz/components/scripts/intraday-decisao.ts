// A decisao do componente de auto-atualizacao, separada para poder ser provada.
//
// Vive fora do .inline.ts por um motivo so: o inline roda no navegador e nao da
// para testar JavaScript em execucao. Isto aqui e funcao pura — slug entra,
// decisao sai — e o intraday-decisao.test.ts prova com os slugs reais.
//
// MARCA_INDICE_V2 (26/11/2026) — duas familias de pagina caem aqui:
//
//   intraday/index              o espelho do pregao CORRENTE, reescrito a cada
//                               15 min. E a pagina do menu e a que fica aberta
//                               durante o pregao.
//   intraday/2026-11-26         o arquivo daquele dia; os slugs antigos
//   intraday/2026-04-20-1351    trazem a hora junto, entao o dia sao os dez
//                               primeiros caracteres.
//
// A v1 exigia AAAA-MM-DD na cauda e tratava o resto como "nao e pagina de
// pregao" — ou seja, desligava o componente exatamente no indice, o unico caso
// que importa com o mercado aberto. Medido em 26/11/2026 com a aba parada em
// 13:30 enquanto o site publicava 14:30. Ver ARMADILHAS, Parte 32.

export type DecisaoIntraday = {
  /** liga o relogio de atualizacao nesta pagina? */
  liga: boolean
  /** e o espelho do pregao corrente (/intraday/)? Nao encerra na virada do dia. */
  ehIndice: boolean
  /** o dia da pagina, AAAA-MM-DD; vazio no indice, que nao tem dia fixo */
  dia: string
  /** o que mostrar quando nao liga; vazio quando liga */
  motivo: string
}

const PREFIXO = "intraday/"
const SO_A_DATA = /^\d{4}-\d{2}-\d{2}$/

export function decidirPagina(slug: string): DecisaoIntraday {
  if (!slug.startsWith(PREFIXO)) {
    return { liga: false, ehIndice: false, dia: "", motivo: "" }
  }

  const cauda = slug.slice(PREFIXO.length)
  const ehIndice = cauda === "index" || cauda === ""
  const dia = cauda.slice(0, 10)

  if (!ehIndice && !SO_A_DATA.test(dia)) {
    return {
      liga: false,
      ehIndice: false,
      dia: "",
      motivo: "atualização automática só vale na página do pregão do dia",
    }
  }

  return { liga: true, ehIndice, dia: ehIndice ? "" : dia, motivo: "" }
}
