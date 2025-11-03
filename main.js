import { PRODUCTS } from "./data/products.js";
import {
  addProduct,
  getExpiredProducts,
  getPromoProducts,
  getTotalValue,
  sortByPrice,
} from "./services/productService.js";

PRODUCTS.forEach((p) => console.log(p.name));
console.log("Produits expirés :", getExpiredProducts(PRODUCTS));
console.log("Produits en promo :", getPromoProducts(PRODUCTS));
console.log("Valeur totale du stock :", getTotalValue(PRODUCTS), "MAD");
console.log(
  "Tri par prix croissant :",
  sortByPrice(PRODUCTS).map((p) => p.name)
);

const newList = await addProduct(PRODUCTS, {
  name: "Savon",
  category: "Hygiène",
  price: 5,
  quantity: 10,
  expiryDate: "2026-01-01",
  tags: ["hygiene"],
});
console.log("Après ajout :", newList.length, "produits");
