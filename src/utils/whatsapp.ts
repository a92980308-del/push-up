import { CheckoutFormData, OrderSummaryItem } from '../types';

export const OWNER_WHATSAPP_DISPLAY = '9505431592';
export const OWNER_WHATSAPP_INTL = '919505431592';
export const FREE_SHIPPING_THRESHOLD = 2999;
export const STANDARD_SHIPPING_FEE = 149;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

export function generateOrderId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `ASMA-${randomDigits}`;
}

export function buildWhatsAppOrderMessage(params: {
  orderId: string;
  customer: CheckoutFormData;
  items: OrderSummaryItem[];
  subtotal: number;
  shipping: number;
  total: number;
}): string {
  const { orderId, customer, items, subtotal, shipping, total } = params;

  const itemLines = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.selectedColor}) x ${item.quantity} = ${formatINR(item.lineTotal)}`
    )
    .join('\n');

  const addressParts = [
    customer.houseNumber,
    customer.streetArea,
    customer.landmark ? `Near ${customer.landmark}` : '',
    `${customer.city}, ${customer.state} - ${customer.pinCode}`,
  ]
    .filter(Boolean)
    .join(', ');

  return [
    `Hello Asma Jewelery! I would like to place an order.`,
    ``,
    `Order Reference: ${orderId}`,
    ``,
    `ORDERED ITEMS:`,
    itemLines,
    ``,
    `Subtotal: ${formatINR(subtotal)}`,
    `Delivery Charges: ${shipping === 0 ? 'Free' : formatINR(shipping)}`,
    `Total Amount: ${formatINR(total)}`,
    ``,
    `CUSTOMER DETAILS:`,
    `Name: ${customer.fullName}`,
    `Mobile: ${customer.mobileNumber}`,
    `WhatsApp: ${customer.whatsappNumber}`,
    `Email: ${customer.email}`,
    `Delivery Address: ${addressParts}`,
    customer.orderNotes ? `Order Notes: ${customer.orderNotes}` : '',
    ``,
    `Please confirm availability and share payment / dispatch details. Thank you!`,
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

export function getWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${OWNER_WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppContactUrl(inquiryText?: string): string {
  const text =
    inquiryText ||
    'Hello Asma Jewelery! I have a question about your jewellery collections.';
  return `https://wa.me/${OWNER_WHATSAPP_INTL}?text=${encodeURIComponent(text)}`;
}
