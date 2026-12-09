import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import SnapCarousel from '@/components/motion/SnapCarousel';
import { Building2, Mic } from 'lucide-react';

/** Procesos en los que Andrés participó. Sin valores individuales ni testimonios. */
const PROJECTS: { title: string; entity?: string; sector: string }[] = [
  { title: 'Nueva Terminal de Transporte de Tunja', sector: 'Obras civiles' },
  {
    title: 'Parque Agroalimentario de Tunja',
    entity: 'Gobernación de Boyacá',
    sector: 'Obras civiles',
  },
  {
    title: 'Hospital de Perros y Gatos de Bogotá',
    entity: 'Secretaría Distrital',
    sector: 'Obras civiles',
  },
  {
    title:
      'Dotación Tecnológica y todas las sedes de la Universidad Pedagógica y Tecnológica de Colombia',
    entity: 'UPTC',
    sector: 'Tecnología',
  },
  {
    title: 'Suministros de Papelería y Artículos de Oficina',
    entity: 'CENAC',
    sector: 'Suministros',
  },
];

/** Logo de un aliado; mientras no haya archivo de imagen se muestra su nombre. */
function PartnerLogo({ name, src, className = 'h-9 sm:h-10' }: { name: string; src?: string; className?: string }) {
  if (src) return <img src={src} alt={name} className={`${className} w-auto`} loading="lazy" decoding="async" />;
  return <span className="text-lg font-bold tracking-tight whitespace-nowrap text-primary sm:text-xl">{name}</span>;
}

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="trayectoria" ref={ref} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="eyebrow eyebrow-center mb-4">Trayectoria</span>
          <h2 className="display-2 text-primary">Proyectos en los que he participado</h2>
          <p className="lede mt-4">
            Procesos de obras civiles que lograron adjudicación, por cerca de $103.000 millones
            en contratación pública.
          </p>
        </motion.div>

        {/* Conferencia destacada: va antes de los proyectos */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          id="conferencia"
          className="relative mb-10 scroll-mt-24 overflow-hidden rounded-xl bg-primary p-6 text-white shadow-lg sm:p-8"
        >
          <div className="grid-texture pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-gold-light uppercase">
                <Mic className="h-4 w-4" strokeWidth={1.75} />
                Conferencista invitado
              </span>
              <h3 className="mt-3 text-xl leading-snug font-semibold text-balance sm:text-2xl">
                TD SYNNEX · canales AWS
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Contratación estatal para canales de tecnología: Acuerdo Marco, evaluación de ofertas,
                fichas técnicas e inteligencia artificial aplicada a licitaciones.
              </p>
              <p className="mt-4 text-xs text-white/50">Webinar en vivo · 8 de diciembre de 2026</p>
            </div>
            <div className="flex shrink-0 items-center justify-center gap-5 rounded-lg bg-white px-6 py-4 shadow-md">
              <PartnerLogo name="TD SYNNEX" src="/partners/td-synnex.webp" className="h-7 sm:h-8" />
              <span className="h-8 w-px bg-border" aria-hidden="true" />
              <PartnerLogo name="AWS" src="/partners/aws.webp" />
            </div>
          </div>
        </motion.article>

        {/* Escritorio: rejilla · Móvil: carrusel */}
        <SnapCarousel
          labels={PROJECTS.map((p) => `Ver ${p.title}`)}
          desktopClassName="md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3"
        >
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="card card-hover flex w-full flex-col p-6"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10 text-gold">
                <Building2 className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="text-base leading-snug font-semibold text-primary">{p.title}</h3>
              {p.entity && <p className="mt-1.5 text-sm text-text-secondary">{p.entity}</p>}
              <div className="mt-auto pt-4">
                <span className="rounded border border-border bg-bg-alt px-2 py-0.5 text-[11px] font-medium text-text-secondary">
                  {p.sector}
                </span>
              </div>
            </motion.article>
          ))}
        </SnapCarousel>
      </div>
    </section>
  );
}
