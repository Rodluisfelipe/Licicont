/**
 * Contenido de /asesor-licitaciones. La página y sus datos estructurados
 * (preguntas frecuentes para Google) salen de aquí.
 */
import { WA_DISPLAY } from '@/lib/whatsapp';

export const ASESOR_PATH = '/asesor-licitaciones';

export const ASESOR_META = {
  title: 'Asesor en licitaciones públicas en Colombia: qué hace y cuánto cobra | Licicont',
  description:
    'Qué hace un asesor en licitaciones públicas, cuándo te conviene y cuánto cobra. Andrés Beltrán estructura y presenta tus ofertas en SECOP II: +10 años, 1% solo si ganas.',
};

export const ASESOR_TASKS = [
  {
    title: 'Encuentra los procesos que te sirven',
    text: 'Revisa SECOP I y II todos los días y filtra los procesos de tu sector que de verdad puedes ganar.',
  },
  {
    title: 'Lee y analiza el pliego',
    text: 'Revisa requisitos habilitantes, experiencia, fichas técnicas y causales de rechazo, y te dice si vale la pena participar. También detecta pliegos direccionados.',
  },
  {
    title: 'Estructura y presenta la oferta',
    text: 'Arma los documentos, calcula una oferta económica competitiva que no te haga perder plata y la presenta en SECOP antes del cierre.',
  },
  {
    title: 'Defiende la oferta',
    text: 'Hace observaciones al pliego, responde requerimientos, subsana a tiempo y presenta observaciones al informe de evaluación.',
  },
  {
    title: 'Te acompaña hasta el contrato',
    text: 'Te guía con las garantías y el registro presupuestal hasta que el contrato queda legalizado.',
  },
];

export const ASESOR_WHEN = [
  'Nunca le has vendido al Estado y no sabes por dónde empezar.',
  'Te has presentado, pero te rechazan las ofertas o no ganas.',
  'No tienes tiempo ni equipo para revisar procesos y armar ofertas cada semana.',
  'Quieres competir en procesos grandes y necesitas que nada falle.',
  'Tu RUP está desactualizado o mal clasificado y te deja por fuera.',
];

export const ASESOR_FAQ: { q: string; a: string }[] = [
  {
    q: '¿Qué hace un asesor en licitaciones públicas?',
    a: 'Busca los procesos de contratación de tu sector, analiza los pliegos, estructura y presenta tu oferta en SECOP II, la defiende durante la evaluación y te acompaña hasta legalizar el contrato. Tú te enfocas en ejecutar.',
  },
  {
    q: '¿Cuánto cobra un asesor en licitaciones?',
    a: 'Depende del servicio. Para un proceso puntual cobro desde $150.000 según la modalidad. Como Socio Licitador, mi área de licitaciones para tu empresa, cobro $1.500.000 al mes más 1% del valor del contrato, y ese 1% solo se cobra si ganas. Para oportunidades grandes, desde $325.000 más 1% solo si ganas.',
  },
  {
    q: '¿Necesito RUP para contratar con el Estado?',
    a: 'Para la mayoría de modalidades sí. En la mínima cuantía no te lo piden. Si lo necesitas, te ayudo a inscribirlo o actualizarlo para que esté clasificado de forma que te permita ganar, no solo para estar inscrito.',
  },
  {
    q: '¿En qué sectores trabajas?',
    a: 'Papelería, cafetería, aseo, tecnología, ferretería, tiquetes aéreos y obras civiles.',
  },
  {
    q: '¿Atiendes empresas de todo el país?',
    a: 'Sí. Trabajo de forma remota con empresas de los 32 departamentos de Colombia, a través de SECOP I y II.',
  },
  {
    q: '¿Cómo empiezo?',
    a: `Haz el diagnóstico gratuito en licicont.me o escríbeme por WhatsApp al ${WA_DISPLAY}. Con tus respuestas te recomiendo el servicio que más te conviene.`,
  },
];
