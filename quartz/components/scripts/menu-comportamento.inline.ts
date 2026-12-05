// menu-comportamento. Ouvintes no window/document: valem para a vida toda da
// pagina, inclusive depois da navegacao SPA do Quartz, sem registrar de novo.

function menuDaEsquerda(): HTMLElement | null {
  // so quando o menu e a coluna da esquerda: barra presa na tela ("sticky") e com as
  // secoes de computador a vista. No celular as secoes de computador somem e o menu e
  // outro (o botao de tres riscos): ali nada muda.
  const sb = document.querySelector<HTMLElement>(".sidebar.left")
  if (!sb || getComputedStyle(sb).position !== "sticky") return null
  const secao = sb.querySelector<HTMLElement>(".explorer.desktop-only")
  if (!secao || secao.offsetParent === null) return null
  // o menu rola sozinho e, chegando ao fim, NAO passa a rolar a pagina
  sb.style.overscrollBehaviorY = "contain"
  sb.dataset.rodaMenu = "v3"
  return sb
}

// passo de quando o script rola por conta propria (menu e coluna da direita): parecido
// com o do navegador. Firefox manda a roda em linhas (3 por clique); Chrome, em pixels.
function pixels(e: WheelEvent, altura: number): number {
  if (e.deltaMode === 1) return e.deltaY * 40
  if (e.deltaMode === 2) return e.deltaY * altura
  return e.deltaY
}

// 2) roda do mouse (v3, 05/12/2026). Em cima do texto quem rola a pagina e o navegador,
// com o passo dele (a v1 rolava a pagina pelo script e o passo ficava curto). A esquerda,
// da borda ate o fim do menu, o script rola o menu (na v2 isso ficou com o navegador, e no
// navegador do Jarbas o menu so rolava em cima da barra de rolagem). Em cima da coluna da
// direita o script rola a pagina, em vez do sumario. Ficam com a roda deles: o grafo
// (zoom), a previa de link e a busca.
window.addEventListener(
  "wheel",
  (e: WheelEvent) => {
    if (e.ctrlKey || e.deltaY === 0) return
    const sb = menuDaEsquerda()
    if (!sb) return
    const alvo = e.target as Element | null
    if (alvo && alvo.closest && alvo.closest(".graph, .popover, .search-container")) return
    if (e.clientX <= sb.getBoundingClientRect().right) {
      sb.scrollTop += pixels(e, sb.clientHeight)
      e.preventDefault()
      return
    }
    if (alvo && alvo.closest && alvo.closest(".sidebar.right")) {
      window.scrollBy(0, pixels(e, window.innerHeight))
      e.preventDefault()
    }
  },
  { passive: false },
)

// 1) clique no nome de uma pasta ABERTA: fecha a pasta e fica na pagina. Fechada:
// segue o link (abre a pagina da pasta e a pasta). Quem fecha e o proprio Quartz,
// pelo clique na setinha, que tambem guarda o estado.
document.addEventListener(
  "click",
  (e: MouseEvent) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
    const alvo = e.target as Element | null
    const a = alvo && alvo.closest ? alvo.closest(".explorer a.folder-title") : null
    if (!a) return
    const li = a.closest("li")
    const dentro = li ? li.querySelector(":scope > .folder-outer") : null
    if (!dentro || !dentro.classList.contains("open")) return
    e.preventDefault()
    e.stopImmediatePropagation()
    const seta = li!.querySelector(":scope > .folder-container > .folder-icon")
    if (seta) seta.dispatchEvent(new MouseEvent("click", { bubbles: true }))
  },
  true,
)
