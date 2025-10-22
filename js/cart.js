import { isUserLoggedIn } from "./utils.js";
import { products } from "./fetchProducts.js";
import { toggleAddRemoveBtns } from "./utils.js";
import { addFav } from "./favourites.js";

export function addToCart(id) {
  if (!isUserLoggedIn()) return (window.location = "login.html");
  let productsInCart = localStorage.getItem("productsInCart")
    ? JSON.parse(localStorage.getItem("productsInCart"))
    : [];
  let choosenItem = products.find((item) => item.id === id);
  // add the item to the productsInCart array and save it to localStorage
  productsInCart = [...productsInCart, choosenItem];
  localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
  localStorage.setItem(`quantity-${id}`, "1");
  toggleAddRemoveBtns(id);
  addToCartDropdownMenu(choosenItem);
  calculateTotalPrice();
}

export function removeFromCart(id) {
  if (!isUserLoggedIn()) return (window.location = "login.html");
  let productsInCart = localStorage.getItem("productsInCart")
    ? JSON.parse(localStorage.getItem("productsInCart"))
    : [];
  const element = document.getElementById(`buyProductItem-${id}`);
  const cartElement = document.getElementById(`product-${id}`);
  let itemIndex = productsInCart.findIndex((item) => item.id === id);
  if (itemIndex !== -1) {
    productsInCart.splice(itemIndex, 1);
    localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
    localStorage.removeItem(`quantity-${id}`);
  }
  // logic for index.html cartDropdown menu
  if (element) {
    toggleAddRemoveBtns(id);
    element?.remove();
    calculateTotalPrice();
  } else if (cartElement) {
    // logic for cartProducts.html  cart
    cartElement?.remove();
    calculateTotalPrice();
  }
}

export function addEventListenersToProducts(arrayOfProducts) {
  arrayOfProducts.forEach((item) =>
    document
      .getElementById(`add-btn-${item.id}`)
      ?.addEventListener("click", () => {
        addToCart(item.id);
      })
  );
  arrayOfProducts.forEach((item) =>
    document
      .getElementById(`remove-btn-${item.id}`)
      ?.addEventListener("click", () => {
        removeFromCart(item.id);
      })
  );
  arrayOfProducts.forEach((item) =>
    document.getElementById(`fav-${item.id}`)?.addEventListener("click", () => {
      addFav(item.id);
    })
  );
}
export function fetchProductsInCartFromLocalStorage() {
  if (!isUserLoggedIn()) return (window.location = "login.html");
  let productsInCart = localStorage.getItem("productsInCart")
    ? JSON.parse(localStorage.getItem("productsInCart"))
    : [];
  if (productsInCart.length > 0) {
    productsInCart.map((item) => {
      addToCartDropdownMenu(item);
      toggleAddRemoveBtns(item.id);
      calculateTotalPrice();
    });
  }
}

export function addToCartDropdownMenu(item) {
  if (!document.getElementById(`buyProductItem-${item.id}`)) {
    let quantity = Number(localStorage.getItem(`quantity-${item.id}`)) || 1;
    let buyProduct = document.querySelector(".buyProduct");

    buyProduct.innerHTML += `<div id="buyProductItem-${item.id}" class="row my-2 pr-2">
        <span class="col-6">${item.title}</span>
        <span class="col-2" id="quantity-${item.id}">${quantity}</span>
        <span class="text-danger mins col-2" id= "decreaseBtn-${item.id}" >-</span>
        <span class="text-success pls col-2" id= "increaseBtn-${item.id}">+</span>
      </div>`;
    document
      .getElementById(`increaseBtn-${item.id}`)
      .addEventListener("click", (e) => {
        e.stopPropagation();
        increaseQuantity(item.id);
      });
    document
      .getElementById(`decreaseBtn-${item.id}`)
      .addEventListener("click", (e) => {
        e.stopPropagation();
        decreaseQuantity(item.id);
      });
  }
}

export function increaseQuantity(id) {
  let quantity = Number(localStorage.getItem(`quantity-${id}`));
  quantity++;
  localStorage.setItem(`quantity-${id}`, quantity.toString());

  let quantityElement = document.getElementById(`quantity-${id}`);
  quantityElement.innerHTML = quantity;
  calculateTotalPrice();
}
export function decreaseQuantity(id) {
  let quantity = Number(localStorage.getItem(`quantity-${id}`));

  if (quantity > 1) {
    quantity--;
    localStorage.setItem(`quantity-${id}`, quantity.toString());
    let quantityElement = document.getElementById(`quantity-${id}`);
    quantityElement.innerHTML = quantity;
  } else {
    removeFromCart(id);
  }
  calculateTotalPrice();
}

export function calculateTotalPrice() {
  let productsInCart = localStorage.getItem("productsInCart")
    ? JSON.parse(localStorage.getItem("productsInCart"))
    : [];

  let total = productsInCart.reduce((acc, item) => {
    let quantity = Number(localStorage.getItem(`quantity-${item.id}`)) || 1;
    acc += Number(item.salePrice) * quantity;
    return acc;
  }, 0);
  localStorage.setItem("totalPrice", JSON.stringify(total));
  let totalPrice = document.querySelector(".total .totalPrice");
  totalPrice.innerHTML = total + " EGP";
}

export function toggleCart() {
  let buyProduct = document.querySelector(".buyProduct");
  let cartsProduct = document.querySelector(".cartsProduct");
  if (buyProduct.innerHTML != "") {
    if (cartsProduct.style.display == "block") {
      cartsProduct.style.display = "none";
    } else {
      cartsProduct.style.display = "block";
    }
  }
}
