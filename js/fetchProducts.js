import { addEventListenersToProducts } from "./cart.js";
import { checkFavorite } from "./favourites.js";

export const products = [
  {
    id: 1,
    title: "Dell G15-5520",
    category: "Labtop",
    color: "Black",
    price: "36870",
    salePrice: "36270",
    imageURL: "images/Labtop1.jpg",
  },
  {
    id: 2,
    title: "Lenovo V15",
    category: "Labtop",
    color: "gray",
    price: "13333",
    salePrice: "13011",
    imageURL: "images/Labtop2.jpg",
  },
  {
    id: 3,
    title: "HP Victus",
    category: "Labtop",
    color: "Black",
    price: "47699",
    salePrice: "47438",
    imageURL: "images/Labtop3.jpg",
  },
  {
    id: 4,
    title: "Dell Vostro",
    category: "Labtop",
    color: "Black",
    price: "29660",
    salePrice: "29320",
    imageURL: "images/Labtop4.jpg",
  },
  {
    id: 5,
    title: "R50i",
    category: "Earbuds",
    color: "Black",
    price: "1699",
    salePrice: "1399",
    imageURL: "images/Earbuds1.jpg",
  },
  {
    id: 6,
    title: "R100",
    category: "Earbuds",
    color: "White",
    price: "1600",
    salePrice: "1499",
    imageURL: "images/Earbuds.jpg",
  },
  {
    id: 7,
    title: "Life P2",
    category: "Earbuds",
    color: "Black",
    price: "2899",
    salePrice: "2699",
    imageURL: "images/Earbuds3.jpg",
  },
  {
    id: 8,
    title: "Life Note E",
    category: "Earbuds",
    color: "Black",
    price: "2485",
    salePrice: "1600",
    imageURL: "images/Earbuds4.jpg",
  },
  {
    id: 8,
    title: "Generic",
    category: "Over Ear",
    color: "Blue",
    price: "215",
    salePrice: "185",
    imageURL: "images/Over Ear1.jpg",
  },
  {
    id: 9,
    title: "Panduo",
    category: "smart watch",
    color: "Green",
    price: "450",
    salePrice: "375",
    imageURL: "images/smartwatch1.jpg",
  },
  {
    id: 10,
    title: "Muktrics",
    category: "smart watch",
    color: "Black",
    price: "400",
    salePrice: "350",
    imageURL: "images/smartwatch2.jpg",
  },
  {
    id: 11,
    title: "BigPlayer",
    category: "smart watch",
    color: "Brown",
    price: "730",
    salePrice: "650",
    imageURL: "images/smartwatch3.jpg",
  },
  {
    id: 12,
    title: "Samsung Galaxy A34",
    category: "phone",
    color: "Awesome Silver",
    price: "11286",
    salePrice: "10400",
    imageURL: "images/phone1.jpg",
  },
  {
    id: 13,
    title: "A24",
    category: "phone",
    color: "Black",
    price: "49900",
    salePrice: "38090",
    imageURL: "images/phone2.jpg",
  },
  {
    id: 14,
    title: "Oppo Reno 8T",
    category: "phone",
    Gold: "gray",
    price: "12793",
    salePrice: "12.445",
    imageURL: "images/phone3.jpg",
  },
  {
    id: 15,
    title: "Galaxy S22",
    category: "phone",
    color: "Green",
    price: "24299",
    salePrice: "24899",
    imageURL: "images/phone4.jpg",
  },
  {
    id: 16,
    title: "Galaxy S22 Ultra",
    category: "phone",
    color: "Phantom Black",
    price: "32800",
    salePrice: "33400",
    imageURL: "images/phone5.jpg",
  },
  {
    id: 17,
    title: "Galaxy S21",
    category: "phone",
    color: "Light Green",
    price: "21990",
    salePrice: "19299",
    imageURL: "images/phone6.jpg",
  },
  {
    id: 18,
    title: "Galaxy Z Fold5",
    category: "phone",
    color: "	Light blue",
    price: "73930",
    salePrice: "66000",
    imageURL: "images/phone7.jpg",
  },
];

export default function fetchProducts() {
  let allProducts = document.querySelector(".products");

  function getData() {
    let pro = products.map((item) => {
      let isFavorite = checkFavorite(item.id);

      let heartIconClass = isFavorite ? "fas" : "far";
      let heightImage;
      switch (item.category) {
        case "phone":
          heightImage = "330px";
          break;

        case "smart watch":
          heightImage = "240px";
          break;
        default:
          heightImage = "200px";
          break;
      }

      let html = `
            <div class="product-item col-4 mb-4 p-4">
                <div class="card border border-info pt-3">
                    <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height:${heightImage};">
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title">Product: ${item.title}.</p>
                        <p class="card-text">Category :${item.category}.</p>
                        <p class="color">Color: ${item.color}.</p>
                        <p class="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
                    <button id="add-btn-${item.id}" class="inline-block btn btn-primary mb-2" >Add To Cart</button>
                    <button id="remove-btn-${item.id}" class="none btn btn-primary mb-2" >Remove From Cart</button>
                        <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="addFav(${item.id})"></i>
                    </div>
                </div>
            </div>
        `;

      return html;
    });

    allProducts.innerHTML = pro.join("");
    addEventListenersToProducts(products);
  }
  getData();
}
