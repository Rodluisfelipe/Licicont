import { StrictMode, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import LandingPage from '@/pages/LandingPage';
import AsesorPage from '@/pages/AsesorPage';
import GuiasPage from '@/pages/GuiasPage';
import GuiaPage from '@/pages/GuiaPage';
import { ASESOR_FAQ, ASESOR_META, ASESOR_PATH } from '@/data/asesorPage';
import { GUIAS, GUIAS_META, GUIAS_PATH, GUIAS_RECIENTES, guiaPath } from '@/data/guias';

/**
 * Punto de entrada del prerenderizado.
 *
 * Las páginas públicas se renderizan a HTML en tiempo de compilación para que
 * los rastreadores que no ejecutan JavaScript —buscadores y asistentes de IA—
 * vean el contenido. Se montan sin el enrutador de la aplicación ni el scroll
 * suave; las rutas privadas no se prerenderizan porque no deben indexarse.
 */
const PAGES: Record<string, () => ReactElement> = {
  '/': () => <LandingPage />,
  [ASESOR_PATH]: () => <AsesorPage />,
  [GUIAS_PATH]: () => <GuiasPage />,
  ...Object.fromEntries(GUIAS.map((g) => [guiaPath(g.slug), () => <GuiaPage guia={g} />])),
};

export function render(url: string): string {
  const Page = PAGES[url] ?? PAGES['/'];
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Page />
      </StaticRouter>
    </StrictMode>
  );
}

const ultimaGuia = GUIAS_RECIENTES[0]?.updated;

/** Páginas extra que el prerenderizado escribe en su propia carpeta, con su cabecera. */
export const EXTRA_PAGES = [
  {
    path: ASESOR_PATH,
    title: ASESOR_META.title,
    description: ASESOR_META.description,
    faq: ASESOR_FAQ,
    video: true,
    crumbs: [{ name: 'Asesor en licitaciones', path: ASESOR_PATH }],
  },
  {
    path: GUIAS_PATH,
    title: GUIAS_META.title,
    description: GUIAS_META.description,
    faq: [],
    crumbs: [{ name: 'Guías', path: GUIAS_PATH }],
  },
  ...GUIAS.map((g) => ({
    path: guiaPath(g.slug),
    title: `${g.title} | Licicont`,
    description: g.description,
    faq: g.faq,
    crumbs: [{ name: 'Guías', path: GUIAS_PATH }, { name: g.title, path: guiaPath(g.slug) }],
    article: { headline: g.title, datePublished: g.published, dateModified: g.updated },
  })),
];

/** Sitemap: se genera en cada compilación, así una guía nueva entra sola. */
export const SITEMAP = [
  { path: '/', lastmod: ultimaGuia, priority: '1.0' },
  { path: ASESOR_PATH, lastmod: '2026-12-11', priority: '0.9' },
  { path: GUIAS_PATH, lastmod: ultimaGuia, priority: '0.8' },
  ...GUIAS.map((g) => ({ path: guiaPath(g.slug), lastmod: g.updated, priority: '0.7' })),
];
