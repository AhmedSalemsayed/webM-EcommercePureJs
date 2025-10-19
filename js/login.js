let userName = document.querySelector("#userName");
let password = document.querySelector("#password");
let signInBtn = document.querySelector("#signIn");

let storedUserName = localStorage.getItem("userName");
let storedPassword = localStorage.getItem("password");

window.onload = () => {
  userName.focus();
};

signInBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let formUsername = userName.value.trim();
  let formPassword = password.value.trim();

  if (!userName.value || !password.value) return alert("Fill Your Data");
  if (formUsername !== storedUserName || formPassword !== storedPassword)
    return alert("Invalid UserName Or Password");

  setTimeout(() => {
    window.location = "index.html";
  }, 500);
});
