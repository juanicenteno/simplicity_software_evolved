// Datos de contacto y enlaces del sitio, en un solo lugar.

// Número de WhatsApp en formato internacional, sin "+" ni espacios.
// Celular argentino: 54 + 9 + código de área + número (sin 0 ni 15).
export const WHATSAPP_NUMBER = '5491171312513';

export const EMAIL = 'juanignaciocenteno5@gmail.com';

export const PORTFOLIO_URL = 'https://juani-portfolio-six.vercel.app/';

export const DEFAULT_WA_MESSAGE =
  'Hola Juani, vi la web de Simplicity y quiero hacerte una consulta por mi alojamiento.';

export function waLink(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
