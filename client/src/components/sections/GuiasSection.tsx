import GuiaCard from '@/components/guias/GuiaCard';
import { GUIAS_PATH, GUIAS_RECIENTES } from '@/data/guias';

/** Últimas guías en la portada: también le muestran a Google las páginas nuevas. */
export default function GuiasSection() {
  const recientes = GUIAS_RECIENTES.slice(0, 3);
  if (recientes.length === 0) return null;

  return (
    <section id="guias" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow eyebrow-center mb-4">Guías</span>
          <h2 className="display-2 text-primary">Lo que debes saber para venderle al Estado</h2>
        </div>
        <div className={`mx-auto grid gap-6 ${recientes.length === 1 ? 'max-w-xl' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
          {recientes.map((g) => (
            <GuiaCard key={g.slug} guia={g} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href={GUIAS_PATH} className="btn btn-outline">
            Ver todas las guías
          </a>
        </div>
      </div>
    </section>
  );
}
