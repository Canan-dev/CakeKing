export const WHATSAPP_NUMBER = '256751946854';
export const DISPLAY_PHONE = '+256 751 946854';

/**
 * Formats an integer amount into Ugandan Shillings (e.g. "UGX 145,000").
 */
export function formatUgx(amount: number): string {
  return `UGX ${amount.toLocaleString('en-US')}`;
}

/**
 * Builds a https://wa.me URL to CakeKing's order line, optionally pre-filled with a message.
 */
export function buildWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message || !message.trim()) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Builds a pre-filled WhatsApp order link for a specific cake.
 */
export function buildCakeOrderUrl(
  cakeName: string,
  priceUgx?: number,
  flavor?: string
): string {
  const details: string[] = [];
  if (flavor) details.push(flavor);
  if (typeof priceUgx === 'number') details.push(formatUgx(priceUgx));

  const detailSuffix = details.length > 0 ? ` (${details.join(' • ')})` : '';
  const message = `Hello CakeKing! I would like to order the ${cakeName}${detailSuffix}. Please share availability and delivery details.`;

  return buildWhatsAppUrl(message);
}
