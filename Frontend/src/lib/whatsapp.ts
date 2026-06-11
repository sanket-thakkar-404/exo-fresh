import type { CartItem } from "./cart-store";

export const WHATSAPP_NUMBER = "919876543210";

export interface OrderForm {
  name: string;
  phone: string;
  address: string;
  pincode: string;
  notes?: string;
}

const INR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function buildWhatsAppOrderURL(items: CartItem[], form: OrderForm): string {
  const total = items.reduce((a, i) => a + i.price * i.quantity, 0);
  const lines = items.map(
    (i) => `• ${i.name} × ${i.quantity} = ${INR(i.price * i.quantity)}`,
  );
  const msg =
    `🛒 *New EXOFRESH Order*\n\n` +
    lines.join("\n") +
    `\n\n*Total: ${INR(total)}*\n\n` +
    `📦 *Delivery Details*\n` +
    `Name: ${form.name}\n` +
    `Phone: ${form.phone}\n` +
    `Address: ${form.address}\n` +
    `Pincode: ${form.pincode}` +
    (form.notes ? `\nNote: ${form.notes}` : "");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export interface InquiryForm {
  name: string;
  phone: string;
  email?: string;
  message: string;
}

export function buildWhatsAppInquiryURL(form: InquiryForm): string {
  const msg =
    `🌿 *EXOFRESH Inquiry*\n\n` +
    `Name: ${form.name}\n` +
    `Phone: ${form.phone}\n` +
    (form.email ? `Email: ${form.email}\n` : "") +
    `\n${form.message}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export function buildSimpleInquiry(productName: string): string {
  const msg = `Hi EXOFRESH! I'd like to inquire about *${productName}*.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export { INR };