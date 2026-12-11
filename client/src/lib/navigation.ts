/**
 * Lleva a una sección de la portada. En la portada se desplaza hasta ella; en
 * cualquier otra página (por ejemplo /asesor-licitaciones) abre la portada en
 * esa sección.
 */
export function goToSection(hash: string): void {
  const el = findSection(hash);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  window.location.assign(`/${hash}`);
}

function findSection(hash: string): Element | null {
  if (!/^#[\w-]+$/.test(hash)) return null;
  return document.querySelector(hash);
}

/** Quita el #sección de la dirección sin recargar, para que refrescar no salte a otra parte. */
function clearHash(): void {
  history.replaceState(history.state, '', window.location.pathname + window.location.search);
}

/**
 * Comportamiento del desplazamiento al cargar y al navegar dentro de la página:
 * - Refrescar siempre deja la página arriba. El navegador intenta volver a la
 *   posición anterior, pero el contenido se vuelve a montar al cargar y en
 *   Safari de iPhone eso dejaba al visitante en un punto distinto.
 * - Si se llega con #sección (por ejemplo desde /asesor-licitaciones), se baja
 *   a esa sección una vez y se limpia la dirección.
 * - Los enlaces a secciones de la misma página se desplazan sin dejar #sección
 *   en la dirección.
 */
export function setupScrollBehavior(): void {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  const hash = window.location.hash;
  if (hash) {
    // Espera a que la aplicación monte la sección antes de bajar.
    window.setTimeout(() => {
      findSection(hash)?.scrollIntoView({ block: 'start' });
      clearHash();
    }, 350);
  } else {
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as Element | null)?.closest?.('a[href]');
    if (!(link instanceof HTMLAnchorElement)) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
    const el = findSection(url.hash);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
