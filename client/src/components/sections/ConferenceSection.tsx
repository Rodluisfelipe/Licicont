import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Mic } from 'lucide-react';

/**
 * Conferencias: sección propia, separada de los proyectos de «Trayectoria».
 * El aviso «Nuevo» de la portada y la insignia de «Sobre mí» llevan aquí (#conferencia).
 */
export default function ConferenceSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="conferencia" ref={ref} className="scroll-mt-20 bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 max-w-2xl text-center"
        >
          <span className="eyebrow eyebrow-center mb-4">Conferencias</span>
          <h2 className="display-2 text-primary">Comparto lo que sé con la industria</h2>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden rounded-xl bg-primary p-6 text-white shadow-lg sm:p-8"
        >
          <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase">
                <Mic className="h-4 w-4" strokeWidth={1.75} />
                Conferencista invitado
              </span>
              <h3 className="mt-3 text-xl leading-snug font-semibold text-balance sm:text-2xl">TD SYNNEX · canales AWS</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Contratación estatal para canales de tecnología: Acuerdo Marco, evaluación de ofertas, fichas técnicas
                e inteligencia artificial aplicada a licitaciones.
              </p>
              <p className="mt-4 text-xs text-white/50">Webinar en vivo · 8 de diciembre de 2026</p>
            </div>
            <div className="flex shrink-0 items-center justify-center gap-5 rounded-lg bg-white px-6 py-4 shadow-md">
              <img src="/partners/td-synnex.webp" alt="TD SYNNEX" className="h-7 w-auto sm:h-8" loading="lazy" decoding="async" />
              <span className="h-8 w-px bg-border" aria-hidden="true" />
              <img src="/partners/aws.webp" alt="AWS" className="h-9 w-auto sm:h-10" loading="lazy" decoding="async" />
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
