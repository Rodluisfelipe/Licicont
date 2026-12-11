import { useEffect, useState } from 'react';
import { CheckCircle, Compass, MessageCircle, Mic, Search } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CredentialForm from '@/components/sections/CredentialForm';
import FloatingCTA from '@/components/sections/FloatingCTA';
import VideoSection from '@/components/sections/VideoSection';
import { SERVICES } from '@/data/services';
import { ASESOR_FAQ, ASESOR_META, ASESOR_TASKS, ASESOR_WHEN } from '@/data/asesorPage';
import { WA_LINK } from '@/lib/whatsapp';

/**
 * Página para quien busca "asesor en licitaciones" en Google. Se prerenderiza
 * como HTML propio (ver scripts/prerender.mjs) con su título y sus datos
 * estructurados; el contenido sale de src/data/asesorPage.ts y src/data/services.ts.
 */
export default function AsesorPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const openForm = () => setIsFormOpen(true);

  useEffect(() => {
    document.title = ASESOR_META.title;
  }, []);

  return (
    <>
      <Navbar onContact={openForm} />
      <main>
        {/* Encabezado */}
        <section className="bg-white pt-28 pb-14 sm:pt-32 sm:pb-16">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <span className="eyebrow eyebrow-center mb-4">Asesor en licitaciones públicas · Colombia</span>
            <h1 className="display-2 text-primary">¿Necesitas un asesor en licitaciones públicas?</h1>
            <p className="lede mt-5">
              Soy Andrés Beltrán Mora y llevo más de 10 años preparando ofertas para el Estado colombiano.
              Le vendo al Estado por ti: encuentro los procesos, estructuro y presento tu oferta en SECOP II
              y la defiendo hasta que el contrato queda firmado.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="/#diagnostico" className="btn btn-lg btn-primary">
                <Compass className="h-[18px] w-[18px]" />
                Haz tu diagnóstico gratis
              </a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-outline">
                <MessageCircle className="h-[18px] w-[18px]" />
                Hablar con Andrés
              </a>
            </div>
          </div>
        </section>

        {/* Qué hace */}
        <section className="bg-bg-alt py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="display-2 text-center text-primary">Qué hace un asesor en licitaciones</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ASESOR_TASKS.map((t, i) => (
                <article key={t.title} className="card p-6">
                  <span className="tnum text-sm font-semibold text-gold-dark">0{i + 1}</span>
                  <h3 className="mt-2 text-base font-semibold text-primary">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{t.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Cuándo conviene */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="display-2 text-center text-primary">Cuándo te conviene un asesor</h2>
            <ul className="mt-8 space-y-3">
              {ASESOR_WHEN.map((w) => (
                <li key={w} className="flex items-start gap-3 text-base text-text-secondary">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <VideoSection />

        {/* Cómo trabajo y precios */}
        <section className="bg-bg-alt py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="display-2 text-center text-primary">Cómo trabajo y cuánto cobro</h2>
            <p className="lede mx-auto mt-4 max-w-2xl text-center">
              Cobro 1%, no 3%, y en los servicios con comisión ese 1% solo se cobra si ganas.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <article key={s.id} className="card flex flex-col p-6">
                  <h3 className="text-lg font-semibold text-primary">{s.name}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{s.tagline}</p>
                  <p className="tnum mt-4 text-xl font-semibold text-gold-dark">{s.price}</p>
                  {s.priceNote && <p className="text-xs text-text-light">{s.priceNote}</p>}
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{s.forWho}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center">
              <a href="/#planes" className="btn btn-outline">
                <Search className="h-4 w-4" />
                Ver el detalle de cada servicio
              </a>
            </div>
          </div>
        </section>

        {/* Trayectoria */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="display-2 text-primary">Por qué trabajar conmigo</h2>
            <p className="lede mt-5">
              Más de 10 años en contratación estatal, participación en procesos que superan los $200.000 millones
              COP y especialización en papelería, cafetería, aseo, tecnología, ferretería, tiquetes aéreos y obras
              civiles. Te responde Andrés Beltrán en persona, no un bot.
            </p>
            <a
              href="/#conferencia"
              className="mx-auto mt-6 inline-flex items-center gap-3 rounded-lg border border-gold/30 bg-gold/5 px-4 py-3 text-left text-sm text-primary transition-colors hover:border-gold/60"
            >
              <Mic className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
              <span>
                <strong className="font-semibold">Conferencista invitado</strong> en el webinar de TD SYNNEX para los
                canales de AWS (diciembre de 2026)
              </span>
            </a>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="bg-bg-alt py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="display-2 text-center text-primary">Preguntas frecuentes</h2>
            <div className="mt-8 space-y-4">
              {ASESOR_FAQ.map((f) => (
                <details key={f.q} className="card group p-5">
                  <summary className="cursor-pointer list-none text-base font-semibold text-primary">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Cierre */}
        <section className="bg-primary py-14 text-center text-white sm:py-16">
          <div className="mx-auto max-w-2xl px-6">
            <h2 className="display-2">Empieza con un diagnóstico gratis</h2>
            <p className="mt-4 text-base text-white/75">6 preguntas, 45 segundos y sin registro. Te digo qué servicio te conviene.</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="/#diagnostico" className="btn btn-lg btn-primary">
                <Compass className="h-[18px] w-[18px]" />
                Hacer mi diagnóstico
              </a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-whatsapp">
                <MessageCircle className="h-[18px] w-[18px]" />
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CredentialForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      <FloatingCTA onContact={openForm} />
    </>
  );
}
