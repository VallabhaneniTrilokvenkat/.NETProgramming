export class Product {
  // Private fields cannot be accessed directly from outside this class.
  private productId: number;
  private productName: string;
  private price = 0;

  constructor(productId: number, productName: string, price: number) {
    this.productId = productId;
    this.productName = productName;
    this.setPrice(price);
  }

  public getProductId(): number {
    return this.productId;
  }

  public getProductName(): string {
    return this.productName;
  }

  public setProductName(productName: string): void {
    if (productName.trim().length === 0) {
      throw new Error("Product name cannot be empty.");
    }
    this.productName = productName;
  }

  public getPrice(): number {
    return this.price;
  }

  public setPrice(price: number): void {
    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Product price must be a non-negative number.");
    }
    this.price = price;
  }

  public displayProduct(): void {
    console.log(
      `ID: ${this.productId} | Product: ${this.productName} | Price: ₹${this.price.toFixed(2)}`
    );
  }
}