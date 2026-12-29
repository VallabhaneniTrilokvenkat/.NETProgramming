import { User } from "./User";
import { Product } from "./Product";
import { Order } from "./Order";
import { Storage } from "../generics/Storage";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {
  constructor(
    userId: number,
    name: string,
    email: string,
    password: string,
    private products: Product[],
    private orderStorage: Storage<Order>
  ) {
    super(userId, name, email, password);
  }

  public displayRole(): void {
    console.log(`${this.name} is a Customer.`);
  }

  public viewProducts(): void {
    console.log("\\nAvailable products:");
    if (this.products.length === 0) {
      console.log("No products are currently available.");
      return;
    }
    this.products.forEach(product => product.displayProduct());
  }

  // Overload signatures (the three ways a caller may use this method).
  public placeOrder(productName: string): Order | null;
  public placeOrder(productName: string, quantity: number): Order | null;
  public placeOrder(productName: string, quantity: number, couponCode: string): Order | null;

  // One implementation handles all three overloads.
  public placeOrder(
    productName: string,
    quantity = 1,
    couponCode?: string
  ): Order | null {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive whole number.");
    }

    const product = this.products.find(
      p => p.getProductName().toLowerCase() === productName.toLowerCase()
    );

    if (!product) {
      console.log(`Cannot place order: ${productName} was not found.`);
      return null;
    }

    const unitPrice = product.getPrice();
    const subtotal = ShoppingUtils.calculateTotal(unitPrice, quantity);
    const discountPercentage = couponCode?.toUpperCase() === "SAVE10" ? 10 : 0;
    const discount = ShoppingUtils.calculateDiscount(subtotal, discountPercentage);
    const total = subtotal - discount;

    const order: Order = {
      orderId: ShoppingUtils.generateOrderId(),
      customerId: this.userId,
      productName: product.getProductName(),
      quantity,
      unitPrice,
      discount,
      total,
      ...(couponCode ? { couponCode } : {})
    };

    this.orderStorage.addItem(order);

    console.log("\\nOrder placed successfully:");
    console.log(`Order ID: ${order.orderId}`);
    console.log(`Product: ${order.productName}`);
    console.log(`Quantity: ${order.quantity}`);
    console.log(`Subtotal: ₹${subtotal.toFixed(2)}`);
    console.log(`Discount: ₹${discount.toFixed(2)}`);
    console.log(`Total: ₹${total.toFixed(2)}`);
    if (couponCode) console.log(`Coupon: ${couponCode}`);

    return order;
  }
}