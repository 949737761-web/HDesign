export function previewNotice(title: string, description: string) {
  window.dispatchEvent(new CustomEvent("hdesign:preview-notice", { detail: { title, description } }))
}
