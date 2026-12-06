export interface OrderItem {
  sku: string;
  quantity: number;
  unitPriceCents: number;
}

export function calculateOrderTotalCents(items: OrderItem[]): number {
  if (!Array.isArray(items)) {
    throw new Error("items must be an array");
  }
  return items.reduce((sum, item) => {
    if (item.quantity < 0 || item.unitPriceCents < 0) {
      throw new Error("quantity and unitPriceCents must be non-negative");
    }
    return sum + item.quantity * item.unitPriceCents;
  }, 0);
}
