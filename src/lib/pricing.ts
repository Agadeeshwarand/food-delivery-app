export function estimatePricing(subtotal: number) {
  const deliveryFee = subtotal >= 299 ? 0 : 25;
  const taxes = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + taxes;
  return { subtotal, deliveryFee, taxes, grandTotal };
}

