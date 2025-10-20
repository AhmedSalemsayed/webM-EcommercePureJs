export function toggleAddRemoveBtns(id) {
  const addBtn = document.getElementById(`add-btn-${id}`);
  const removeBtn = document.getElementById(`remove-btn-${id}`);

  addBtn.classList.toggle("inline-block");
  addBtn.classList.toggle("none");

  removeBtn.classList.toggle("inline-block");
  removeBtn.classList.toggle("none");
}

export function isUserLoggedIn() {
  return localStorage.getItem("userName") ? true : false;
}
