import { useState, useEffect, useCallback, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import RevealText from '@/components/motion/RevealText';
import { DURATION, EASE_OUT } from '@/lib/easing';
import { MessageCircle, TrendingUp, FileCheck, BarChart3, MapPin, Compass } from 'lucide-react';

const ROTATING_WORDS = [
  'suministros',
  'obras civiles',
  'tecnología',
  'papelería y aseo',
  'ferretería',
  'tiquetes aéreos',
];

const STATS = [
  { value: '+$200.000', label: 'millones COP en procesos', icon: <BarChart3 className="h-5 w-5" /> },
  { value: '+10', label: 'Años de experiencia', icon: <TrendingUp className="h-5 w-5" /> },
  { value: '+100', label: 'Procesos participados', icon: <FileCheck className="h-5 w-5" /> },
  { value: '32', label: 'Departamentos cubiertos', icon: <MapPin className="h-5 w-5" /> },
];

function useRotatingWord(words: string[], interval = 2800) {
  const [index, setIndex] = useState(0);
  const next = useCallback(() => setIndex((i) => (i + 1) % words.length), [words.length]);
  useEffect(() => {
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [next, interval]);
  return words[index];
}

export default function HeroSection({ onContact }: { onContact: () => void }) {
  const word = useRotatingWord(ROTATING_WORDS);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // El hero cede el paso: se hunde y se desenfoca mientras entra lo siguiente.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const auraY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const auraScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  const motionStyle = reduced
    ? undefined
    : { y: contentY, opacity: contentOpacity, scale: contentScale };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white pt-24 pb-0 sm:pt-28"
    >
      {/* Auras de fondo: se alejan más rápido que el contenido */}
      <motion.div
        style={reduced ? undefined : { y: auraY, scale: auraScale }}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
      </motion.div>

      <div className="mx-auto max-w-7xl px-6">
        <motion.div style={motionStyle} className="mx-auto max-w-3xl text-center">
          {/* Novedad del mes: lo primero que se ve al entrar */}
          <motion.a
            href="#conferencia"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="group mx-auto mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-gold/40 bg-white py-1.5 pr-3.5 pl-1.5 text-left shadow-sm transition-colors hover:border-gold sm:gap-3 sm:pr-4"
          >
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-light opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-light" />
              </span>
              Nuevo
            </span>
            <span className="hidden shrink-0 items-center gap-2 min-[420px]:flex">
              <img src="/partners/td-synnex.webp" alt="TD SYNNEX" className="h-3.5 w-auto" decoding="async" />
              <span className="h-3.5 w-px bg-border" aria-hidden="true" />
              <img src="/partners/aws.webp" alt="AWS" className="h-4 w-auto" decoding="async" />
            </span>
            <span className="min-w-0 text-xs leading-snug font-medium text-primary sm:text-[13px]">
              <span className="min-[420px]:hidden">Conferencista invitado de TD SYNNEX para los canales de AWS</span>
              <span className="hidden min-[420px]:inline">Conferencista invitado para los canales de AWS</span>
            </span>
            <span className="shrink-0 text-gold transition-transform group-hover:translate-x-0.5" aria-hidden="true">
              →
            </span>
          </motion.a>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_OUT }}
            className="mb-5"
          >
            <span className="eyebrow eyebrow-center">
              <span className="sm:hidden">Suministros · Obras · Tecnología · Tiquetes</span>
              <span className="hidden sm:inline">
                Suministros, obras civiles, tecnología, ferretería y tiquetes aéreos
              </span>
            </span>
          </motion.div>

          {/* Headline with rotating word */}
          <h1 className="display-1 text-primary">
            <RevealText text="Transformo" delay={0.08} />
            <br />
            <span className="relative inline-grid h-[1.2em] items-center overflow-hidden">
              {/* Invisible sizer — reserves width of longest word */}
              {ROTATING_WORDS.map((w) => (
                <span key={w} className="invisible col-start-1 row-start-1 text-gold" aria-hidden="true">
                  {w}
                </span>
              ))}
              <AnimatePresence mode="wait">
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: '30%', filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: '0%', filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: '-30%', filter: 'blur(4px)' }}
                  transition={{ duration: 0.35 }}
                  className="col-start-1 row-start-1 text-gold"
                >
                  {word}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            <RevealText text="en contratos ganados" delay={0.22} />
          </h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.slow, ease: EASE_OUT, delay: 0.42 }}
            className="mx-auto mt-6 max-w-xl"
          >
            <p className="text-lg font-semibold text-primary sm:text-xl">
              Le vendo al Estado por ti — y cobro 1%, no 3%.
            </p>
            <p className="lede mt-3">
              Estructuro y presento tus ofertas en SECOP II: papelería, aseo, cafetería,
              tecnología, ferretería, tiquetes aéreos y obras civiles. +10 años y análisis
              financiero propio. La comisión solo la pagas cuando ganas.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.slow, ease: EASE_OUT, delay: 0.52 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              onClick={() => {
                const el = document.querySelector('#diagnostico');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn btn-lg btn-primary magnetic-btn"
            >
              <Compass className="h-[18px] w-[18px]" />
              Descubre tu plan ideal
            </button>
            <button
              onClick={onContact}
              className="btn btn-lg btn-outline"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              Hablar con Andrés
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DURATION.slow, ease: EASE_OUT, delay: 0.62 }}
            className="mt-5 flex flex-col items-center gap-2"
          >
            <div className="flex items-center gap-2.5 rounded-full border border-border bg-white py-1.5 pr-4 pl-1.5 shadow-xs">
              <img
                src="/andres.jpeg"
                alt="Andrés Beltrán Mora"
                className="h-7 w-7 rounded-full object-cover"
                width="28"
                height="28"
              />
              <span className="text-xs font-medium text-text-secondary">
                Te responde <strong className="text-primary">Andrés Beltrán</strong>, no un bot
              </span>
            </div>
            <p className="text-xs text-text-light">
              Respuesta el mismo día · 6 preguntas · 45 segundos · sin registro
            </p>
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-14 max-w-5xl"
        >
          <div className="card grid grid-cols-2 gap-y-7 bg-white/85 p-7 backdrop-blur-md sm:p-9 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center px-2 text-center ${
                  i < STATS.length - 1 ? 'lg:border-r lg:border-border' : ''
                }`}
              >
                <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-lg bg-gold/10 text-gold">
                  {stat.icon}
                </div>
                <p className="tnum text-2xl font-semibold text-primary sm:text-[1.75rem]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-text-secondary">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
