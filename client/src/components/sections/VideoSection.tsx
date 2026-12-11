import { useState } from 'react';
import { MessageCircle, Play } from 'lucide-react';
import { whatsappUrl } from '@/lib/whatsapp';

/** Video promocional publicado en YouTube (canal @Licicont.27). */
const PROMO_VIDEO = {
  id: '1kECjRbkx30',
  title: '¿Licitar con el Estado es pura rosca?',
};

const VIDEO_MESSAGE = 'Hola Andrés, vi tu video y quiero EMPEZAR a venderle al Estado. ¿Por dónde comienzo?';

/**
 * Sección con el video promocional. Muestra solo la miniatura hasta que el
 * visitante toca reproducir: el reproductor de YouTube (modo de privacidad
 * mejorada, youtube-nocookie) se carga en ese momento y no antes.
 */
export default function VideoSection() {
  const [playing, setPlaying] = useState(false);
  const { id, title } = PROMO_VIDEO;

  return (
    <section id="video" className="bg-bg-alt py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <span className="eyebrow eyebrow-center mb-4">Mira en 40 segundos</span>
        <h2 className="display-2 text-primary">{title}</h2>
        <p className="lede mx-auto mt-4 max-w-2xl">
          No es rosca: es saber por dónde entrar. Empieza por la modalidad correcta, acumula experiencia y crece
          paso a paso.
        </p>

        <div className="relative mx-auto mt-8 aspect-video w-full overflow-hidden rounded-xl bg-primary shadow-lg">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 h-full w-full cursor-pointer"
              aria-label={`Reproducir el video: ${title}`}
            >
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width="480"
                height="360"
              />
              <span className="absolute inset-0 bg-primary/20 transition-colors group-hover:bg-primary/10" />
              <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-primary shadow-lg transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" />
              </span>
            </button>
          )}
        </div>

        <a
          href={whatsappUrl(VIDEO_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-lg btn-whatsapp mt-8"
        >
          <MessageCircle className="h-5 w-5" />
          Escríbeme EMPEZAR por WhatsApp
        </a>
      </div>
    </section>
  );
}
