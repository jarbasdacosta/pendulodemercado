// MenuComportamento (pedido do Jarbas em 05/12/2026): o menu da esquerda
// 1) pasta aberta fecha no clique no nome; fechada abre a pagina dela, como sempre;
// 2) a roda do mouse rola o menu com o mouse a esquerda e a pagina a direita.
// Nao desenha nada: so carrega o script. Fica no afterBody do layout.
import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import script from "./scripts/menu-comportamento.inline"

export default (() => {
  const MenuComportamento: QuartzComponent = () => null
  MenuComportamento.afterDOMLoaded = script
  return MenuComportamento
}) satisfies QuartzComponentConstructor
