import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {
  // Private: only Admin can access this product collection directly.
  private products: Product[];

  constructor(
    userId: number,
    name: string,
    email: string,
    password: string,
    products: Product[] = []
  ) {
    super(userId, name, email, password);
    this.products = products;
  }

  public displayRole(): void {
    console.log(`${this.name} is an Admin.`);
  }

  public addProduct(product: Product): void {
    if (this.products.some(p => p.getProductId() === product.getProductId())) {
      console.log(`Product ID ${product.getProductId()} already exists.`);
      return;
    }
    this.products.push(product);
    console.log(`${product.getProductName()} added successfully.`);
  }

  public updateProduct(productId: number, productName: string, price: number): boolean {
    const product = this.products.find(p => p.getProductId() === productId);
    if (!product) {
      console.log(`Product ID ${productId} not found.`);
      return false;
    }

    // Setters validate the new values.
    product.setProductName(productName);
    product.setPrice(price);
    console.log(`Product ID ${productId} updated successfully.`);
    return true;
  }

  public deleteProduct(productId: number): boolean {
    const index = this.products.findIndex(p => p.getProductId() === productId);
    if (index === -1) {
      console.log(`Product ID ${productId} not found.`);
      return false;
    }
    const [deleted] = this.products.splice(index, 1);
    console.log(`${deleted.getProductName()} deleted successfully.`);
    return true;
  }

  public getProducts(): Product[] {
    // Return a copy so callers cannot change the Admin's array itself.
    return [...this.products];
  }

  public showAdminStatus(): void {
    console.log(`Account status: ${this.accountStatus}`);
  }
}