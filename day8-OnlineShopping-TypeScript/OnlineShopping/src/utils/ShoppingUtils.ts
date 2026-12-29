export namespace ShoppingUtils {
  export function calculateDiscount(amount: number, discountPercentage: number): number {
    if (amount < 0 || discountPercentage < 0 || discountPercentage > 100) {
      throw new Error("Invalid amount or discount percentage.");
    }
    return (amount * discountPercentage) / 100;
  }

  export function calculateTotal(unitPrice: number, quantity: number): number {
    if (unitPrice < 0 || !Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Invalid price or quantity.");
    }
    return unitPrice * quantity;
  }

  export function generateOrderId(): string {
    return `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
}