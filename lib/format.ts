export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export const COMPLIMENTARY_SHIPPING_THRESHOLD = 500;

export function getShippingRemaining(subtotal: number): number {
  return Math.max(0, COMPLIMENTARY_SHIPPING_THRESHOLD - subtotal);
}
