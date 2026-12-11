/**
 * Accesos rápidos a las plataformas oficiales de contratación estatal.
 * Enlaces verificados el 11 de diciembre de 2026. La consulta de SECOP I usa
 * el consultor oficial de Colombia Compra Eficiente, porque el acceso antiguo
 * de contratos.gov.co ya no responde.
 */
export interface Acceso {
  label: string;
  description: string;
  href: string;
}

export const ACCESOS: Acceso[] = [
  {
    label: 'SECOP II · Iniciar sesión',
    description: 'Entra a tu cuenta de proveedor para presentar ofertas.',
    href: 'https://community.secop.gov.co/STS/Users/Login/Index',
  },
  {
    label: 'SECOP II · Buscar procesos',
    description: 'Consulta los procesos abiertos sin iniciar sesión.',
    href: 'https://community.secop.gov.co/Public/Tendering/ContractNoticeManagement/Index?currentLanguage=es-CO&Country=CO',
  },
  {
    label: 'SECOP I · Consultar procesos',
    description: 'Consultor oficial de Colombia Compra Eficiente (SECOP I, II y Tienda Virtual).',
    href: 'https://consultaprocesos.colombiacompra.gov.co/',
  },
  {
    label: 'Tienda Virtual del Estado',
    description: 'Acuerdos Marco de Precios y compras por catálogo.',
    href: 'https://www.colombiacompra.gov.co/secop/tvec',
  },
  {
    label: 'Consultar RUP en el RUES',
    description: 'Revisa el Registro Único de Proponentes de cualquier empresa.',
    href: 'https://www.rues.org.co/',
  },
];

export const ACCESOS_WA_MESSAGE =
  'Hola Andrés, encontré un proceso en el SECOP y quiero saber si me conviene. ¿Me ayudas a revisarlo?';
