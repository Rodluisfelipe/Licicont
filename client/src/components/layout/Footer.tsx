import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { ACCESOS, ACCESOS_WA_MESSAGE } from '@/data/accesos';
import { SERVICES } from '@/data/services';
import { WA_DISPLAY, WA_LINK, whatsappUrl } from '@/lib/whatsapp';

/** El footer navega de verdad: cada enlace lleva a su sección. */
const LINKS: Record<string, { label: string; href: string }[]> = {
  Servicios: SERVICES.map((s) => ({ label: s.name, href: '/#planes' })),
  'Empieza aquí': [
    { label: 'Asesor en licitaciones', href: '/asesor-licitaciones' },
    { label: 'Guías', href: '/guias' },
    { label: 'Diagnóstico gratuito', href: '/#diagnostico' },
    { label: 'Cómo trabajo', href: '/#proceso' },
    { label: 'Trayectoria', href: '/#trayectoria' },
    { label: 'Preguntas frecuentes', href: '/#faq' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary pt-12 pb-24 md:pb-6">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5 inline-flex rounded-lg bg-white px-4 py-3">
              <img
                src="/logo-full.png"
                alt="LICICONT — Licitaciones y Contratas"
                className="h-20 w-auto"
                loading="lazy"
                decoding="async"
                width="512"
                height="360"
              />
            </div>
            <p className="mb-5 max-w-xs text-sm leading-relaxed text-white/60">
              Asesoría especializada en licitaciones públicas y contratación estatal en Colombia. 
              +10 años de experiencia. Andrés Beltrán Mora.
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm text-white/60">
                <MapPin className="h-4 w-4 text-gold" />
                Bogotá D.C., Colombia
              </div>
              <a href="mailto:licitacionesycontratas@gmail.com" className="flex items-center gap-2 py-1 text-sm text-white/60 transition-colors hover:text-gold">
                <Mail className="h-4 w-4 text-gold" />
                licitacionesycontratas@gmail.com
              </a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-1 text-sm text-white/60 transition-colors hover:text-gold">
                <Phone className="h-4 w-4 text-gold" />
                {WA_DISPLAY}
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="eyebrow eyebrow-light mb-4">{title}</h4>
              <ul className="space-y-0.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-block py-1.5 text-sm text-white/50 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Accesos rápidos a plataformas oficiales */}
          <div>
            <h4 className="eyebrow eyebrow-light mb-4">Accesos rápidos</h4>
            <ul className="space-y-0.5">
              {ACCESOS.map((a) => (
                <li key={a.href}>
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-1.5 text-sm text-white/50 transition-colors hover:text-gold"
                  >
                    {a.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl(ACCESOS_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block text-sm leading-snug text-gold-light transition-colors hover:text-gold"
            >
              ¿Encontraste un proceso y no sabes si te conviene? Escríbeme y lo revisamos →
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="rule-gold my-8" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-white/40">
            &copy; {year} LICICONT. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-xs text-white/40 transition-colors hover:text-gold"
            >
              WhatsApp
            </a>
            <a
              href="https://www.instagram.com/licicont_?igsh=bHljb3B1aTB3M3p2&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-xs text-white/40 transition-colors hover:text-gold"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@licicont_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-xs text-white/40 transition-colors hover:text-gold"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
