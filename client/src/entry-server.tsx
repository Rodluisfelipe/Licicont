import { StrictMode, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import LandingPage from '@/pages/LandingPage';
import AsesorPage from '@/pages/AsesorPage';
import { ASESOR_FAQ, ASESOR_META, ASESOR_PATH } from '@/data/asesorPage';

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

/** Páginas extra que el prerenderizado escribe en su propia carpeta, con su cabecera. */
export const EXTRA_PAGES = [
  {
    path: ASESOR_PATH,
    title: ASESOR_META.title,
    description: ASESOR_META.description,
    faq: ASESOR_FAQ,
    breadcrumb: 'Asesor en licitaciones',
  },
];
