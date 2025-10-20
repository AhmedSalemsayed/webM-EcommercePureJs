export default function checkNoInternet() {
  let noInternet = document.querySelector(".noInternet");

  window.onload = () => {
    if (window.navigator.onLine) {
      noInternet.style.display = "none";
    } else {
      noInternet.style.display = "block";
    }
  };

  window.addEventListener("online", () => {
    noInternet.style.display = "none";
  });

  window.addEventListener("offline", () => {
    noInternet.style.display = "block";
  });
}
