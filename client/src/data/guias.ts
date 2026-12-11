/**
 * Guías y artículos de /guias. Cada guía se prerenderiza en su propia carpeta
 * con su título, datos estructurados y entrada en el sitemap (ver
 * src/entry-server.tsx y scripts/prerender.mjs): publicar una guía es agregarla aquí.
 *
 * Texto en línea: **negrita** y [enlace](https://…).
 */

export type GuiaBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'check'; items: string[] }
  | { type: 'callout'; text: string };

export interface Guia {
  slug: string;
  title: string;
  /** Descripción para Google y para la tarjeta del listado (máx. ~155 caracteres). */
  description: string;
  /** Etiqueta corta que se ve sobre el título. */
  tag: string;
  published: string;
  updated: string;
  readMinutes: number;
  intro: string;
  blocks: GuiaBlock[];
  faq: { q: string; a: string }[];
  sources: { label: string; url?: string }[];
  /** Mensaje con el que se abre WhatsApp desde esta guía. */
  waMessage: string;
}

export const GUIAS_PATH = '/guias';
export const guiaPath = (slug: string) => `${GUIAS_PATH}/${slug}`;

export const GUIAS: Guia[] = [
  {
    slug: 'cierre-de-vigencia-2026',
    title: 'Cierre de vigencia 2026: por qué las entidades aceleran sus compras en diciembre y cómo aprovecharlo',
    description:
      'Lo que no se compromete antes del 31 de diciembre se pierde. Qué es el cierre de vigencia, qué cambia con el recorte de 2026 y cómo prepararte como proveedor.',
    tag: 'Actualidad',
    published: '2026-12-11',
    updated: '2026-12-11',
    readMinutes: 5,
    intro:
      'Cada diciembre pasa lo mismo: en el SECOP aparecen procesos de mínima cuantía con plazos cortos, las entidades piden cotizaciones con urgencia y algunos contratos se firman en la última semana del año. No es casualidad: es el cierre de la vigencia fiscal. Te explico por qué pasa, qué cambia este año con el recorte al presupuesto y cómo prepararte para aprovecharlo sin ponerte en riesgo.',
    blocks: [
      { type: 'h2', text: '¿Qué es el cierre de vigencia?' },
      {
        type: 'p',
        text: 'En Colombia el año fiscal va del 1 de enero al 31 de diciembre. Lo dice el principio de anualidad del Estatuto Orgánico del Presupuesto (**artículo 14 del Decreto 111 de 1996**): después del 31 de diciembre no se pueden asumir compromisos con cargo a las apropiaciones del año que se cierra, y los saldos que no se comprometieron caducan sin excepción.',
      },
      {
        type: 'p',
        text: 'En palabras simples: **el presupuesto que una entidad no comprometa antes del 31 de diciembre, lo pierde**. Por eso, en noviembre y diciembre, muchas entidades aceleran sus procesos de contratación.',
      },
      {
        type: 'callout',
        text: 'Comprometer no es lo mismo que pagar. La entidad compromete el presupuesto cuando firma el contrato y expide el registro presupuestal; el pago puede llegar después.',
      },
      { type: 'h2', text: '¿Qué pasa con los contratos que no terminan antes del 31 de diciembre?' },
      {
        type: 'p',
        text: 'La anualidad tiene excepciones que, como proveedor, te conviene conocer:',
      },
      {
        type: 'ul',
        items: [
          '**Vigencias futuras:** permiten que un contrato se ejecute en varios años, con autorización previa (Ley 819 de 2003, artículos 10 y siguientes).',
          '**Reservas presupuestales:** compromisos legalmente contraídos que al 31 de diciembre no se alcanzaron a cumplir y que se ejecutan el año siguiente.',
          '**Cuentas por pagar:** lo que ya se recibió a satisfacción, pero no se alcanzó a pagar antes del cierre.',
        ],
      },
      {
        type: 'p',
        text: 'Para ti esto significa que **un contrato firmado en diciembre puede pagarse en enero o más tarde**. Antes de ofertar, revisa en el pliego el plazo de ejecución y la forma de pago.',
      },
      { type: 'h2', text: 'Lo que cambia en 2026: el recorte de $13,8 billones' },
      {
        type: 'p',
        text: 'El 22 de octubre de 2026 el Gobierno expidió el **Decreto 1585**, que recortó cerca de **$13,8 billones** del Presupuesto General de la Nación de 2026, según el [Ministerio de Hacienda](https://www.minhacienda.gov.co/w/gobierno-cumple-su-compromiso-de-austeridad-recorta-13-8-billones-pgn-2026), el equivalente al 0,7 % del PIB.',
      },
      {
        type: 'p',
        text: 'Entre las entidades con recortes más grandes, la prensa menciona a Invías, la Aeronáutica Civil, la Registraduría y la Rama Judicial. Según [El Tiempo](https://www.eltiempo.com/economia/sectores/gobierno-pasa-la-tijera-al-presupuesto-general-2026-estos-son-los-sectores-donde-recortara-13-8-billones-3595738), el recorte no afecta los compromisos que ya estaban perfeccionados.',
      },
      {
        type: 'p',
        text: '¿Qué significa para ti? Que en algunas entidades nacionales puede haber menos procesos nuevos de aquí a fin de año. Pero el decreto recorta el presupuesto nacional: **las alcaldías y gobernaciones tienen su propio presupuesto y su propio cierre de vigencia**.',
      },
      { type: 'h2', text: 'Cómo aprovechar el cierre de vigencia sin meterte en problemas' },
      {
        type: 'check',
        items: [
          '**Revisa el SECOP todos los días.** En diciembre aparecen invitaciones de mínima cuantía con plazos de apenas unos días hábiles.',
          '**Ten tus documentos al día:** RUT, certificado de existencia y representación, RUP si aplica y los soportes de experiencia listos para cargar.',
          '**Asegura tu capacidad de entrega.** Muchas compras de fin de año piden entregar antes del 31 de diciembre. Si no tienes el inventario o el proveedor, no ofertes.',
          '**Habla antes con tu aseguradora.** Las pólizas se piden con afán y en diciembre todos las piden al tiempo.',
          '**Calcula tu flujo de caja.** El pago puede llegar en enero o después si el contrato queda como reserva o cuenta por pagar.',
          '**Lee la forma de pago** y confirma que el contrato tenga registro presupuestal antes de empezar a ejecutar.',
        ],
      },
      { type: 'h2', text: 'Y en 2027: ojo con la Ley de Garantías' },
      {
        type: 'p',
        text: 'En octubre de 2027 hay elecciones de autoridades locales. Durante los cuatro meses anteriores, alcaldes y gobernadores no pueden celebrar convenios interadministrativos para ejecutar recursos públicos. Por eso **el primer semestre de 2027 será clave** para los proveedores. Te lo explicaré en una próxima guía.',
      },
    ],
    faq: [
      {
        q: '¿Qué es el cierre de vigencia fiscal?',
        a: 'Es el fin del año fiscal, el 31 de diciembre. Por el principio de anualidad (artículo 14 del Decreto 111 de 1996), después de esa fecha no se pueden asumir compromisos con cargo al presupuesto del año que se cierra y los saldos no comprometidos caducan.',
      },
      {
        q: '¿Qué pasa si mi contrato no se paga antes del 31 de diciembre?',
        a: 'Si el contrato quedó comprometido, la entidad puede pagarlo el año siguiente a través de una reserva presupuestal o una cuenta por pagar. Revisa la forma de pago del pliego y planea tu flujo de caja.',
      },
      {
        q: '¿El recorte del Decreto 1585 de 2026 afecta a las alcaldías y gobernaciones?',
        a: 'El decreto recorta el Presupuesto General de la Nación. Las alcaldías y gobernaciones manejan su propio presupuesto y su propio cierre de vigencia.',
      },
    ],
    sources: [
      { label: 'Decreto 111 de 1996, Estatuto Orgánico del Presupuesto (Función Pública)', url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=5306' },
      { label: 'Ministerio de Hacienda: recorte de $13,8 billones al PGN 2026', url: 'https://www.minhacienda.gov.co/w/gobierno-cumple-su-compromiso-de-austeridad-recorta-13-8-billones-pgn-2026' },
      { label: 'El Tiempo: sectores del recorte al Presupuesto 2026', url: 'https://www.eltiempo.com/economia/sectores/gobierno-pasa-la-tijera-al-presupuesto-general-2026-estos-son-los-sectores-donde-recortara-13-8-billones-3595738' },
      { label: 'Ley 819 de 2003 (vigencias futuras)' },
    ],
    waMessage: 'Hola Andrés, leí tu guía sobre el cierre de vigencia y quiero aprovechar los procesos de fin de año. ¿Me ayudas?',
  },
];

/** Guías de la más reciente a la más antigua. */
export const GUIAS_RECIENTES = [...GUIAS].sort((a, b) => b.published.localeCompare(a.published));

export const GUIAS_META = {
  title: 'Guías de contratación estatal para proveedores | Licicont',
  description:
    'Guías prácticas y actualidad de contratación estatal en Colombia: SECOP II, modalidades, presupuesto y cómo venderle al Estado. Por Andrés Beltrán, asesor en licitaciones.',
};

export const formatFecha = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
