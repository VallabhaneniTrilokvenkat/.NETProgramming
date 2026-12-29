import { Product } from "../models/Product";

export interface ProductOperations {
  addProduct(product: Product): void;
  updateProduct(productId: number, productName: string, price: number): boolean;
  deleteProduct(productId: number): boolean;
}