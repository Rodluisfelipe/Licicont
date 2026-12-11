import { ArrowRight } from 'lucide-react';
import { formatFecha, guiaPath, type Guia } from '@/data/guias';

/** Tarjeta de una guía en el listado y en la portada. */
export default function GuiaCard({ guia }: { guia: Guia }) {
  return (
    <a href={guiaPath(guia.slug)} className="card card-hover group flex h-full flex-col p-6 text-left no-underline">
      <span className="text-[11px] font-semibold tracking-[0.16em] text-gold-dark uppercase">{guia.tag}</span>
      <h3 className="mt-2 text-lg leading-snug font-semibold text-primary">{guia.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{guia.description}</p>
      <div className="mt-auto flex items-center justify-between pt-5 text-xs text-text-light">
        <span>
          {formatFecha(guia.published)} · {guia.readMinutes} min de lectura
        </span>
        <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
      </div>
    </a>
  );
}
