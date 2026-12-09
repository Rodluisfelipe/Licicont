import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import Parallax from '@/components/motion/Parallax';
import RevealText from '@/components/motion/RevealText';
import { CheckCircle, ChevronDown, Compass, MessageCircle, Mic } from 'lucide-react';

/** Credenciales de un vistazo, antes de que nadie lea un párrafo. */
const CREDENTIALS = [
  { value: '+$200.000', label: 'millones COP en procesos' },
  { value: '10 años', label: 'en contratación estatal' },
  { value: '7 nichos', label: 'de especialización' },
];

const EXPERTISE = [
  'Estructuro y presento ofertas de papelería, cafetería, aseo y ferretería',
  'Compito por ti en tiquetes aéreos y turismo',
  'Estructuro ofertas de tecnología y software',
  'Preparo ofertas de obras civiles e infraestructura',
  'Analizo pliegos y detecto direccionamiento',
  'Armo ofertas económicas competitivas',
  'Te acompaño hasta legalizar el contrato',
];

export default function AboutSection({ onContact }: { onContact: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="sobre-mi" ref={ref} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0">
          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center lg:sticky lg:top-24"
          >
            <Parallax distance={26} className="relative w-full max-w-72 lg:max-w-80">
              {/* Gold premium frame */}
              <div className="rounded-xl bg-gradient-to-br from-gold-light via-gold to-gold-dark p-[2px] shadow-lg">
                <div className="rounded-[11px] bg-white p-[3px]">
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src="/andres.jpeg"
                      alt="Andrés Beltrán Mora — Especialista en Licitaciones Públicas y Contratación Estatal en Colombia"
                      className="h-auto w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width="320"
                      height="320"
                    />
                  </div>
                </div>
              </div>
              {/* Floating card */}
              <div className="absolute right-4 -bottom-6 left-4 rounded-lg border border-border bg-white/95 px-4 py-3.5 shadow-md backdrop-blur-md">
                <p className="text-[15px] font-semibold text-primary">
                  Andrés Beltrán Mora
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-text-secondary">
                  Especialista en licitaciones públicas y contratación estatal
                </p>
              </div>
            </Parallax>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="eyebrow mb-4">Sobre mí</span>
            <h2 className="display-2 text-primary">
              <RevealText text="Más de una década ganando" />{' '}
              <span className="text-gold">
                <RevealText text="licitaciones públicas" delay={0.12} />
              </span>
            </h2>

            {/* Credenciales rápidas */}
            <div className="mt-6 grid grid-cols-1 gap-2 min-[360px]:grid-cols-3 sm:gap-3">
              {CREDENTIALS.map((c) => (
                <div key={c.label} className="min-w-0 rounded-lg border border-border bg-bg-alt px-1.5 py-3.5 text-center sm:px-3">
                  <p className="tnum text-[0.9375rem] leading-tight font-semibold text-gold-dark min-[400px]:text-base sm:text-lg">
                    {c.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-tight text-balance text-text-secondary">{c.label}</p>
                </div>
              ))}
            </div>

            {/* Conferencia: autoridad de un vistazo */}
            <a
              href="#trayectoria"
              className="mt-3 flex items-center gap-3 rounded-lg border border-gold/30 bg-gold/5 px-4 py-3 text-sm text-primary transition-colors hover:border-gold/60"
            >
              <Mic className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.75} />
              <span className="min-w-0">
                <strong className="font-semibold">Conferencista invitado</strong> en el webinar de TD SYNNEX para los
                canales de AWS
              </span>
            </a>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary">
              <p>
                Desde 2015 descubrí mi pasión por la contratación pública y desde entonces he construido
                una trayectoria enfocada en comprender, estructurar y ganar procesos licitatorios con el Estado colombiano.
              </p>
              <p>
                Durante más de <strong className="text-primary">6 años en el sector de obras civiles</strong>, participé
                en procesos que lograron la adjudicación de proyectos de gran impacto: la <strong className="text-primary">Nueva Terminal
                de Transporte de Tunja</strong>, el <strong className="text-primary">Parque Agroalimentario de Tunja</strong>{' '}
                con la Gobernación de Boyacá, y el <strong className="text-primary">Hospital de Perros y Gatos de Bogotá</strong>{' '}
                con la Secretaría Distrital — sumando aproximadamente <strong className="text-primary">$103.000 millones</strong> en contratación pública.
              </p>
            </div>

            {/* Trayectoria completa — a un clic, sin muro de texto */}
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 pt-4 text-base leading-relaxed text-text-secondary">
              <p>
                Posteriormente amplié mi experiencia al <strong className="text-primary">sector de suministros</strong>:{' '}
                <strong className="text-primary">papelería, cafetería, aseo y tecnología</strong> — donde llevo más de 4 años participando en procesos
                que también superan los <strong className="text-primary">$100.000 millones</strong> en contratos. Estos nichos son la puerta de entrada
                perfecta para empresas que quieren empezar en SECOP de forma segura.
              </p>
              <p>
                Hoy me especializo en <strong className="text-primary">7 nichos clave</strong>: papelería, cafetería, aseo,
                tecnología, ferretería, tiquetes aéreos y obras civiles. Uso{' '}
                <strong className="text-primary">Inteligencia Artificial</strong> en la estructuración de licitaciones
                con <strong className="text-primary">habilidades (Skills) estructuradas y supervisadas por mí</strong>:
                la IA acelera; la revisión final es humana. Mi enfoque no es vender cursos grabados:
                es <strong className="text-primary">acompañarte con casos reales, paso a paso</strong>, hasta que ganes.
              </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="-mx-2 mt-2 inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-semibold text-gold-dark transition-colors hover:text-gold"
            >
              {expanded ? 'Ver menos' : 'Leer mi trayectoria completa'}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              />
            </button>

            {/* What you'll learn */}
            <div className="mt-7 rounded-lg border border-border bg-bg-alt p-6">
              <p className="eyebrow mb-4">Lo que hago por ti</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {EXPERTISE.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span className="text-sm text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() =>
                  document
                    .querySelector('#diagnostico')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="btn btn-lg btn-primary magnetic-btn"
              >
                <Compass className="h-[18px] w-[18px]" />
                Ver qué servicio me corresponde
              </button>
              <button
                onClick={onContact}
                className="btn btn-lg btn-outline"
              >
                <MessageCircle className="h-[18px] w-[18px]" />
                Hablemos
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
