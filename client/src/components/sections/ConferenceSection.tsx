import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Bot, Check, Mic } from 'lucide-react';

const TEMAS = [
  'Acuerdo Marco de Precios: cómo opera y cómo se compite',
  'Cómo evalúan las entidades y cómo calcular una oferta ganadora',
  'Cronograma, fechas clave y adendas que cambian las reglas',
  'Fichas técnicas: leerlas bien y cumplirlas al 100%',
  'Topes de IVA y cuantías con la UVT 2027',
  'La guía de inteligencia artificial de Colombia Compra Eficiente',
];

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
          <div className="relative">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-10">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase">
                  <Mic className="h-4 w-4" strokeWidth={1.75} />
                  Conferencista invitado
                </span>
                <h3 className="mt-3 text-xl leading-snug font-semibold text-balance sm:text-2xl">TD SYNNEX · canales AWS</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                  Capacité a los canales de tecnología de AWS sobre cómo venderle al Estado colombiano: lo que hay que
                  saber antes de ofertar y dónde se pierden la mayoría de los procesos.
                </p>
              </div>
              <div className="order-last flex shrink-0 items-center justify-center gap-5 rounded-lg bg-white px-6 py-4 shadow-md md:order-none">
                <img src="/partners/td-synnex.webp" alt="TD SYNNEX" className="h-7 w-auto sm:h-8" loading="lazy" decoding="async" />
                <span className="h-8 w-px bg-border" aria-hidden="true" />
                <img src="/partners/aws.webp" alt="AWS" className="h-9 w-auto sm:h-10" loading="lazy" decoding="async" />
              </div>
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-2 text-sm text-white/85 sm:grid-cols-2 lg:grid-cols-3">
              {TEMAS.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" strokeWidth={2} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3 rounded-lg border border-white/15 bg-white/5 p-4">
              <Bot className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" strokeWidth={1.75} />
              <p className="text-sm leading-relaxed text-white/85">
                <span className="font-semibold text-white">Cierre con demostración en vivo de Claudio</span>, mi asistente
                virtual con inteligencia artificial para licitaciones públicas: la IA aplicada al trabajo real de preparar
                ofertas.
              </p>
            </div>
            <p className="mt-4 text-xs text-white/50">Webinar en vivo por Microsoft Teams · 7 de diciembre de 2026 · 45 minutos</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
