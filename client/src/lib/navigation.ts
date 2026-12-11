/**
 * Lleva a una sección de la portada. En la portada se desplaza hasta ella; en
 * cualquier otra página (por ejemplo /asesor-licitaciones) abre la portada en
 * esa sección.
 */
export function goToSection(hash: string): void {
  const el = document.querySelector(hash);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  window.location.assign(`/${hash}`);
}
