export const WHATSAPP_NUMBER = '2349129129572';
export const DISPLAY_PHONE = '09129129572';
export const INTERNATIONAL_PHONE = '+234 912 912 9572';
export const CONTACT_EMAIL = 'dollyziba@gmail.com';

export interface WhatsAppOrderDetails {
  productName: string;
  price: string;
  size: string;
  color: string;
  quantity: number;
}

export function generateWhatsAppOrderUrl(details: WhatsAppOrderDetails): string {
  const message = `Hello Zinat Luxe! I would like to order the following product:
Product: ${details.productName}
Price: ${details.price}
Size: ${details.size}
Colour: ${details.color}
Quantity: ${details.quantity}
Please confirm availability and provide the ordering details. Thank you!`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function generateGeneralWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage || "Hello Zinat Luxe! I would like to make an inquiry regarding your luxury collections and bespoke concierge styling.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
