/** Apply menu appearance to existing elements and portals mounted later. */
export function observeMenuAppearance(document: Document, appearance: string) {
  const inverted = appearance.startsWith("inverted")
  const translucent = appearance.endsWith("translucent")
  const update = () => {
    for (const element of document.querySelectorAll<HTMLElement>(".cn-menu-target, [data-menu-translucent]")) {
      if (element.classList.contains("cn-menu-target")) element.classList.toggle("dark", inverted)
      element.classList.toggle("cn-menu-translucent", translucent)
      element.toggleAttribute("data-menu-translucent", !translucent)
    }
  }
  update()
  const observer = new MutationObserver(update)
  observer.observe(document.body, { childList: true, subtree: true })
  return () => observer.disconnect()
}
