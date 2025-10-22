import { decreaseQuantity, increaseQuantity, removeFromCart } from "./cart.js";
import { addFav } from "./favourites.js";
import { products } from "./fetchProducts.js";
function fetchCartProducts() {
  let productsInCart = localStorage.getItem("productsInCart")
    ? JSON.parse(localStorage.getItem("productsInCart"))
    : [];
  let allProducts = document.querySelector(".products");
  if (productsInCart.length > 0) {
    let y = productsInCart.map((item) => {
      let quantity = Number(localStorage.getItem(`quantity-${item.id}`)) || 1;

      return `
        <div id="product-${item.id}" class="product-item col-6 mb-4">
        <div class="card border border-info">
          <div class="row">
            <div class="col-md-4">
              <img class="product-item-img card-img-top ml-3 mt-4" src="${item.imageURL}" alt="Card image">
            </div>
            <div class="col-md-8">
              <div class="product-item-desc card-body pb-0">
                <p class="card-title">Product: ${item.title}.</p>
                <p class="card-text">Category: ${item.category}.</p>
                <p class="color">Color: ${item.color}.</p>
                <p class="card-price">Price: <span><del>${item.price}</del> EGP ${item.salePrice}</span></p>
              </div>

              <div class="product-item-action d-flex justify-content-between align-items-center pr-4 pl-3">
                <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-primary mb-2 d-inline-block" >Remove From Cart</button>
                <span id="decreaseBtn-${item.id}" class="text-danger mins p-0 m-0" style="font-size : 30px;  cursor: pointer; " >-</span>
                <span id="increaseBtn-${item.id}" class="text-success pls p-0 m-0" style="font-size : 30px;  cursor: pointer; " >+</span>
                <div class="text-primary" style="font-size : 25px" id="quantity-${item.id}">${quantity}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    });
    allProducts.innerHTML = y.join("");
    addEventListenerToCartProducts(productsInCart);
    document.querySelector(".totalPrice").innerHTML =
      localStorage.getItem("totalPrice");
  }
}
function addEventListenerToCartProducts(products) {
  products.map((product) => {
    document
      .getElementById(`increaseBtn-${product.id}`)
      .addEventListener("click", (e) => {
        increaseQuantity(product.id);
      });
    document
      .getElementById(`decreaseBtn-${product.id}`)
      .addEventListener("click", (e) => {
        decreaseQuantity(product.id);
      });
    document
      .getElementById(`remove-btn-${product.id}`)
      .addEventListener("click", (e) => {
        removeFromCart(product.id);
      });
  });
}

function renderFavCarousel() {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  let pro = [];
  let slideContent = "";
  const itemsPerSlide = 3;

  for (let i = 0; i < favorites.length; i++) {
    const favoriteId = favorites[i];
    const item = products.find((product) => product.id === favoriteId);
    if (item) {
      const heartIconClass = "fas";

      slideContent += `
        <div class="col-4" id="fav-item-${item.id}">
          <div class="card border border-info pt-3">
            <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height: 150px;">
            <div class="row px-4">
              <div class="product-itm-desc card-body pb-2 pl-4 col-10">
                <p class="card-title">Product: ${item.title}.</p>
                <p class="card-text">Category: ${item.category}.</p>
              </div>
              <div class="product-item-action d-flex justify-content-between mt-4 pt-4 col-2">
                <i id="fav-${item.id}" class="${heartIconClass} fa-heart "></i>
              </div>
            </div>
          </div>
        </div>
      `;
      // create a  carousel div for  every 3 slides or if the slide is the last one
      if ((i + 1) % itemsPerSlide === 0 || i === favorites.length - 1) {
        pro.push(`
          <div class="carousel-item ${pro.length === 0 ? "active" : ""}">
            <div class="row">${slideContent}</div>
          </div>
        `);

        slideContent = "";
      }
    }
  }

  const carouselInner = document.querySelector(".carousel-inner");
  carouselInner.innerHTML = pro.join("");
  addEventListenersToFavProducts();
}

function addEventListenersToFavProducts() {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  for (let i = 0; i < favorites.length; i++) {
    const favoriteId = favorites[i];
    document
      .getElementById(`fav-${favoriteId}`)
      .addEventListener("click", () => {
        addFav(favoriteId);
        document.getElementById(`fav-item-${favoriteId}`).remove();
      });
  }
}
fetchCartProducts();
renderFavCarousel();
