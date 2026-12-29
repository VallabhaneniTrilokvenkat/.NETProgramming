import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Order } from "./models/Order";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

// Generic storage can store different types because T is selected at creation.
const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

console.log("========== ONLINE SHOPPING MANAGEMENT SYSTEM ==========");

// Initial products
const laptop = new Product(101, "Laptop", 55000);
const phone = new Product(102, "Phone", 20000);
productStorage.addItem(laptop);
productStorage.addItem(phone);

// Admin manages the catalogue.
const admin = new Admin(1, "Arun", "arun@shop.com", "admin123", productStorage.getAllItems());
admin.displayRole();
admin.login("admin123");
admin.addProduct(new Product(103, "Headphones", 2500));
admin.updateProduct(102, "Smartphone", 22000);
admin.deleteProduct(103);
admin.showAdminStatus();

// Keep the customer catalogue in sync with the Admin's current products.
const customer = new Customer(
  2,
  "Ravi",
  "ravi@shop.com",
  "customer123",
  admin.getProducts(),
  orderStorage
);
customerStorage.addItem(customer);

customer.displayRole();
customer.login("customer123");
customer.viewProducts();

// All three overloaded method formats.
customer.placeOrder("Laptop");
customer.placeOrder("Smartphone", 2);
customer.placeOrder("Laptop", 1, "SAVE10");

// Demonstrate generic storage retrieval.
console.log("\\n========== GENERIC STORAGE ==========");
console.log(`Products stored: ${productStorage.getAllItems().length}`);
console.log(`Customers stored: ${customerStorage.getAllItems().length}`);
console.log(`Orders stored: ${orderStorage.getAllItems().length}`);
console.log("First customer:", customerStorage.getItem(0).name);
console.log("First order:", orderStorage.getItem(0));

// Demonstrate namespace utility methods directly.
console.log("\\n========== SHOPPING UTILITIES ==========");
console.log(`10% discount on ₹1000: ₹${ShoppingUtils.calculateDiscount(1000, 10)}`);
console.log(`3 items at ₹250 each: ₹${ShoppingUtils.calculateTotal(250, 3)}`);
console.log(`Generated order ID: ${ShoppingUtils.generateOrderId()}`);

// Uncomment to see price validation reject a negative price.
// const invalidProduct = new Product(999, "Invalid", -100);
