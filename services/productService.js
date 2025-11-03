import { isExpired } from "../utils/date.js";
const delay = (ms) => new Promise((res) => setTimeout(res, ms));
export const addProduct = async (list, newP) => {
  await delay(300);
  const id = Math.max(...list.map((p) => p.id)) + 1;
  return [...list, { id, ...newP }];
};
export const getExpiredProducts = (products) =>
  products.filter((p) => isExpired(p.expiryDate));

export const getPromoProducts = (products) =>
  products.filter((p) => p.tags.includes("promo"));

export const getTotalValue = (products) =>
  products.reduce((sum, p) => sum + p.price * p.quantity, 0);

export const sortByPrice = (products) =>
  [...products].sort((a, b) => a.price - b.price);
