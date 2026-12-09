import type { ImageMetadata } from 'astro';

import pnPlano from '../assets/casos/pn_plano.png';
import pnReservas from '../assets/casos/pn_reservas.png';
import pnModal from '../assets/casos/pn_modal.png';
import pnWeb from '../assets/casos/punta_norte.png';
import adAlertas from '../assets/casos/ad_alertas.png';
import adCalendario from '../assets/casos/panel_reservas.png';
import adIngresos from '../assets/casos/ad_ingresos.png';
import adHoy from '../assets/casos/ad_hoy.png';
import adWeb from '../assets/casos/ayres_dorados.png';
import calafateWeb from '../assets/casos/ayres_calafate.png';
import altosWeb from '../assets/casos/altos_iguazu.png';
import yvyWeb from '../assets/casos/yvy_travel.png';

export interface CaseImage {
  src: ImageMetadata;
  alt: string;
  caption: string;
  /** Captura de un sistema interno con datos inventados. */
  ejemplo?: boolean;
}

export interface Caso {
  id: string;
  cliente: string;
  queEs: string;
  lugar?: string;
  estado?: 'en desarrollo';
  problema: string;
  solucion: string[];
  resultado?: string;
  imagenes: CaseImage[];
  link?: { href: string; label: string };
}

/** Los dos casos principales: sistemas que usa la recepción todos los días. */
export const casosDestacados: Caso[] = [
  {
    id: 'punta-norte',
    cliente: 'Punta Norte Deptos',
    queEs: 'Web y sistema de reservas',
    lugar: 'Playas Doradas, Río Negro',
    problema:
      '22 departamentos en varios complejos. Las reservas llegaban por WhatsApp, por teléfono y de empresas, y se anotaban en planillas. Para saber qué estaba libre o cuánto debía cada uno había que revisar todo a mano.',
    solucion: [
      'Plano de ocupación: todos los departamentos y fechas en una sola pantalla.',
      'El sistema no deja cargar dos reservas en el mismo departamento y las mismas fechas.',
      'Señas con vencimiento, pagos parciales y reservas de grupos.',
      'Cuentas de empresas, con vouchers y facturas adjuntas.',
      'Cada reserva se copia sola a la planilla de Google que usaban antes.',
      'Exportación a Excel y PDF, usuarios con permisos e historial de cambios.',
      'Web con tarifas claras: la consulta llega por WhatsApp con las fechas y el departamento ya escritos.',
    ],
    resultado:
      'Toda la ocupación y lo que debe cada huésped o empresa, en un solo lugar y al día.',
    imagenes: [
      { src: pnPlano, alt: 'Plano de ocupación con reservas por departamento y por día', caption: 'Plano de ocupación', ejemplo: true },
      { src: pnReservas, alt: 'Listado de reservas con estado de pago', caption: 'Reservas y pagos', ejemplo: true },
      { src: pnModal, alt: 'Ficha de una reserva con seña y saldo', caption: 'Ficha de reserva', ejemplo: true },
      { src: pnWeb, alt: 'Página de inicio de la web de Punta Norte Deptos', caption: 'La web' },
    ],
    link: { href: 'https://puntanortedeptos.com/', label: 'Ver la web' },
  },
  {
    id: 'ayres-dorados-panel',
    cliente: 'Ayres Dorados',
    queEs: 'Control de sobreventas y panel de reservas',
    problema:
      'Lodge de 20 habitaciones y 2 departamentos. Vende por Todo Alojamiento y la recepción organiza todo en una grilla de Google. Las dos no coincidían: aparecían reservas sin habitación, cargas duplicadas y sobreventas.',
    solucion: [
      'Un bot revisa cada hora, de 7 a 23, las ventas contra la grilla de la recepción.',
      'Carga en la grilla lo que falta, solo en casillas libres. Nunca borra nada.',
      'Avisa sobreventas, cancelaciones y diferencias, con sonido y notificación.',
      'Cada aviso queda registrado: quién lo vio y quién lo resolvió.',
      'Calendario del mes con cuántas habitaciones quedan libres cada noche.',
      'Cuánto cobrarle a cada huésped al llegar, con ficha en PDF.',
      'Resumen diario por mail.',
    ],
    resultado:
      'Las sobreventas se detectan dentro de la hora, no el día que llega el huésped.',
    imagenes: [
      { src: adAlertas, alt: 'Panel de alertas con una sobreventa y una reserva sin habitación', caption: 'Alertas', ejemplo: true },
      { src: adCalendario, alt: 'Calendario mensual con habitaciones libres por noche', caption: 'Calendario', ejemplo: true },
      { src: adIngresos, alt: 'Listado de ingresos del día con el saldo a cobrar de cada huésped', caption: 'Ingresos del día', ejemplo: true },
      { src: adHoy, alt: 'Resumen del día con llegadas y salidas', caption: 'Hoy', ejemplo: true },
    ],
  },
];

/** Webs y herramientas: casos más cortos. */
export const casos: Caso[] = [
  {
    id: 'ayres-calafate',
    cliente: 'Ayres de Calafate',
    queEs: 'Web de hotel boutique',
    lugar: 'El Calafate, Santa Cruz',
    problema: 'Huéspedes de todo el mundo que necesitan ver el hotel y reservar en su idioma.',
    solucion: [
      'Web en español, inglés y portugués.',
      'Buscador de fechas que abre el motor de reservas del hotel con la búsqueda ya cargada.',
    ],
    imagenes: [{ src: calafateWeb, alt: 'Página de inicio de la web de Ayres de Calafate', caption: 'La web' }],
    link: { href: 'https://www.ayresdecalafate.com/', label: 'Ver la web' },
  },
  {
    id: 'ayres-dorados-web',
    cliente: 'Ayres Dorados',
    queEs: 'Web del lodge',
    problema: 'Que el huésped que llega desde Google pueda ver el lodge y reservar sin vueltas.',
    solucion: [
      'Buscador propio de fechas y huéspedes.',
      'Lleva al motor de reservas con la búsqueda ya cargada.',
      'Galería de fotos y contacto directo.',
    ],
    imagenes: [{ src: adWeb, alt: 'Página de inicio de la web de Ayres Dorados', caption: 'La web' }],
    link: { href: 'https://www.ayresdorados.com/', label: 'Ver la web' },
  },
  {
    id: 'altos-iguazu',
    cliente: 'Altos del Iguazú',
    queEs: 'Web de hotel',
    lugar: 'Misiones',
    estado: 'en desarrollo',
    problema: 'Pasar de consultas sueltas a reservas directas desde la web.',
    solucion: [
      'Web en español, inglés y portugués.',
      'Buscador conectado al motor de reservas del hotel.',
      'WhatsApp como respaldo para quien prefiere consultar.',
    ],
    imagenes: [{ src: altosWeb, alt: 'Vista previa de la web de Altos del Iguazú', caption: 'Vista previa' }],
  },
  {
    id: 'yvy-travel',
    cliente: 'Yvy Travel',
    queEs: 'Web de agencia de viajes',
    problema: 'Consultas incompletas que obligaban a preguntar todo de nuevo.',
    solucion: [
      'Armador de viajes en 4 pasos.',
      'La consulta llega por WhatsApp con todos los datos del viaje.',
    ],
    imagenes: [{ src: yvyWeb, alt: 'Página de inicio de la web de Yvy Travel', caption: 'La web' }],
    link: { href: 'https://yvytravel.com/', label: 'Ver la web' },
  },
];
