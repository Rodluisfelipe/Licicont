import { useEffect, useState } from 'react';
import { CheckCircle, ChevronRight, Compass, ExternalLink, Info, MessageCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CredentialForm from '@/components/sections/CredentialForm';
import FloatingCTA from '@/components/sections/FloatingCTA';
import GuiaCard from '@/components/guias/GuiaCard';
import InlineText from '@/components/guias/InlineText';
import { GUIAS_PATH, GUIAS_RECIENTES, formatFecha, type Guia } from '@/data/guias';
import { ASESOR_PATH } from '@/data/asesorPage';
import { whatsappUrl } from '@/lib/whatsapp';

/** Página de una guía (/guias/:slug). El contenido sale de src/data/guias.ts. */
export default function GuiaPage({ guia }: { guia: Guia }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const openForm = () => setIsFormOpen(true);
  const otras = GUIAS_RECIENTES.filter((g) => g.slug !== guia.slug).slice(0, 2);

  useEffect(() => {
    document.title = `${guia.title} | Licicont`;
  }, [guia.title]);

  return (
    <>
      <Navbar onContact={openForm} />
      <main>
        <article className="bg-white pt-28 pb-14 sm:pt-32">
          <div className="mx-auto max-w-3xl px-6">
            <nav aria-label="Ruta" className="flex items-center gap-1.5 text-xs text-text-light">
              <a href="/" className="hover:text-gold-dark">Inicio</a>
              <ChevronRight className="h-3 w-3" />
              <a href={GUIAS_PATH} className="hover:text-gold-dark">Guías</a>
            </nav>
            <span className="mt-6 inline-block text-[11px] font-semibold tracking-[0.16em] text-gold-dark uppercase">{guia.tag}</span>
            <h1 className="display-2 mt-2 text-primary">{guia.title}</h1>

            {/* Autor */}
            <div className="mt-6 flex items-center gap-3 border-y border-border py-4">
              <img src="/andres.jpeg" alt="Andrés Beltrán Mora" className="h-11 w-11 rounded-full object-cover" width="44" height="44" />
              <div className="text-sm">
                <p className="font-semibold text-primary">Andrés Beltrán Mora</p>
                <p className="text-text-light">
                  Asesor en licitaciones públicas · {formatFecha(guia.published)} · {guia.readMinutes} min de lectura
                </p>
              </div>
            </div>

            <p className="mt-8 text-lg leading-relaxed text-text-secondary">{guia.intro}</p>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-text-secondary">
              {guia.blocks.map((b, i) => {
                switch (b.type) {
                  case 'h2':
                    return <h2 key={i} className="pt-6 text-2xl font-semibold tracking-tight text-primary">{b.text}</h2>;
                  case 'p':
                    return <p key={i}><InlineText text={b.text} /></p>;
                  case 'ul':
                    return (
                      <ul key={i} className="list-disc space-y-2 pl-6 marker:text-gold">
                        {b.items.map((it) => <li key={it}><InlineText text={it} /></li>)}
                      </ul>
                    );
                  case 'check':
                    return (
                      <ul key={i} className="space-y-3">
                        {b.items.map((it) => (
                          <li key={it} className="flex items-start gap-3">
                            <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                            <span><InlineText text={it} /></span>
                          </li>
                        ))}
                      </ul>
                    );
                  case 'callout':
                    return (
                      <p key={i} className="flex items-start gap-3 rounded-lg border border-gold/30 bg-gold/5 px-4 py-3 text-primary">
                        <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                        <span><InlineText text={b.text} /></span>
                      </p>
                    );
                }
              })}
            </div>

            {/* Llamado a la acción */}
            <div className="mt-12 rounded-xl bg-primary p-6 text-center text-white sm:p-8">
              <p className="text-xl font-semibold">¿Quieres aprovechar estos procesos con alguien que ya conoce el camino?</p>
              <p className="mt-2 text-sm text-white/75">Te respondo yo, Andrés, el mismo día.</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a href={whatsappUrl(guia.waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <MessageCircle className="h-5 w-5" />
                  Escríbeme por WhatsApp
                </a>
                <a href="/#diagnostico" className="btn btn-primary">
                  <Compass className="h-5 w-5" />
                  Diagnóstico gratis
                </a>
              </div>
            </div>

            {/* Preguntas frecuentes */}
            {guia.faq.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl font-semibold tracking-tight text-primary">Preguntas frecuentes</h2>
                <div className="mt-5 space-y-3">
                  {guia.faq.map((f) => (
                    <details key={f.q} className="card p-5">
                      <summary className="cursor-pointer list-none font-semibold text-primary">{f.q}</summary>
                      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Fuentes */}
            <section className="mt-12 border-t border-border pt-6">
              <h2 className="text-sm font-semibold tracking-[0.14em] text-text-light uppercase">Fuentes</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {guia.sources.map((s) => (
                  <li key={s.label}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-text-secondary hover:text-gold-dark">
                        {s.label} <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-text-secondary">{s.label}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-text-light">
                Actualizado el {formatFecha(guia.updated)}. Esta guía es informativa; para tu caso concreto, revisa el pliego y la norma vigente.
              </p>
            </section>
          </div>
        </article>

        {/* Más guías */}
        <section className="bg-bg-alt py-12">
          <div className="mx-auto max-w-5xl px-6">
            {otras.length > 0 && (
              <>
                <h2 className="mb-6 text-center text-2xl font-semibold text-primary">Más guías</h2>
                <div className="grid gap-6 md:grid-cols-2">{otras.map((g) => <GuiaCard key={g.slug} guia={g} />)}</div>
              </>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={GUIAS_PATH} className="btn btn-outline">Todas las guías</a>
              <a href={ASESOR_PATH} className="btn btn-outline">¿Qué hace un asesor en licitaciones?</a>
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
