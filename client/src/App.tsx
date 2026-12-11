import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import LandingPage from '@/pages/LandingPage';
import AsesorPage from '@/pages/AsesorPage';
import { ASESOR_PATH } from '@/data/asesorPage';
import GuiasPage from '@/pages/GuiasPage';
import GuiaPage from '@/pages/GuiaPage';
import { GUIAS, GUIAS_PATH } from '@/data/guias';

function GuiaRoute() {
  const { slug } = useParams();
  const guia = GUIAS.find((g) => g.slug === slug);
  return guia ? <GuiaPage guia={guia} /> : <Navigate to={GUIAS_PATH} replace />;
}
import AccesoPage from '@/pages/AccesoPage';
import ForbiddenPage from '@/pages/ForbiddenPage';

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.07, duration: 1.2, smoothWheel: true }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path={ASESOR_PATH} element={<AsesorPage />} />
          <Route path={GUIAS_PATH} element={<GuiasPage />} />
          <Route path={`${GUIAS_PATH}/:slug`} element={<GuiaRoute />} />
          <Route path="/acceso/:codigo" element={<AccesoPage />} />
          <Route path="/forbidden" element={<ForbiddenPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ReactLenis>
  );
}
