function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getLoggedUser() {
  return JSON.parse(localStorage.getItem("loggedUser"));
}

function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "index.html";
}
