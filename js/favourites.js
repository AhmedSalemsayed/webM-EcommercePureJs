function checkFavorite(itemId) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  // console.log(favorites);
  let isFavorite = favorites.includes(itemId);
  // console.log(isFavorite);

  return isFavorite;
  // return false;
}

function addFav(id) {
  //check if user is logged in
  if (localStorage.getItem("userName")) {
    var heartIcon = document.getElementById(`fav-${id}`);
    if (heartIcon.classList.contains("far")) {
      heartIcon.classList.remove("far");
      heartIcon.classList.add("fas");
      addToFavorites(id);
    } else {
      heartIcon.classList.remove("fas");
      heartIcon.classList.add("far");
      removeFromFavorites(id);
    }
  } else {
    window.location = "login.html";
  }
}

function addToFavorites(itemId) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  console.log(favorites);
  if (!favorites.includes(itemId)) {
    favorites.push(itemId);
  }
  // console.log(favorites);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function removeFromFavorites(itemId) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  // console.log(favorites);
  let index = favorites.indexOf(itemId);
  if (index !== -1) {
    favorites.splice(index, 1);
  }
  // console.log(favorites);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

export { checkFavorite, addFav };
