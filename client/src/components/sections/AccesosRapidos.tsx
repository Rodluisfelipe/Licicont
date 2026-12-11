import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { ACCESOS, ACCESOS_WA_MESSAGE } from '@/data/accesos';
import { whatsappUrl } from '@/lib/whatsapp';

/** Tarjetas de accesos rápidos a SECOP, Tienda Virtual y RUES (página /guias). */
export default function AccesosRapidos() {
  return (
    <section id="accesos" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="eyebrow eyebrow-center mb-4">Accesos rápidos</span>
          <h2 className="display-2 text-primary">Plataformas oficiales para proveedores</h2>
          <p className="lede mt-4">Las páginas que un proveedor del Estado abre todos los días, a un clic.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACCESOS.map((a) => (
            <a
              key={a.href}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-xl border border-primary/10 bg-bg-alt p-5 transition hover:border-gold hover:shadow-md"
            >
              <span>
                <span className="block font-semibold text-primary">{a.label}</span>
                <span className="mt-1 block text-sm text-primary/60">{a.description}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-gold transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
          <div className="flex flex-col justify-between gap-4 rounded-xl bg-primary p-5 text-white sm:col-span-2 lg:col-span-1">
            <p className="text-sm leading-relaxed text-white/80">
              <span className="block font-semibold text-white">¿Encontraste un proceso y no sabes si te conviene?</span>
              Escríbeme y lo revisamos.
            </p>
            <a
              href={whatsappUrl(ACCESOS_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              Revisemos tu proceso
            </a>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-primary/40">
          Enlaces a sitios oficiales del Estado colombiano. Se abren en una pestaña nueva.
        </p>
      </div>
    </section>
  );
}
