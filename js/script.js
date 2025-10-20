import setSearchMode from "./search.js";
import fetchProducts from "./fetchProducts.js";
import checkNoInternet from "./checkNoInternet.js";
import { fetchProductsInCartFromLocalStorage, toggleCart } from "./cart.js";

document.addEventListener("DOMContentLoaded", () => {
  checkNoInternet();
  fetchProducts();
  fetchProductsInCartFromLocalStorage();
  setSearchMode();
  document.querySelector(".shoppingCart").addEventListener("click", toggleCart);
});
