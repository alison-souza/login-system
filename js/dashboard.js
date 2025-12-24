const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
if (loggedUser.role === "admin") {
  document.getElementById("admin-btn").style.display = "block";
}

if (!loggedUser) {
  window.location.href = "index.html";
}

const users = JSON.parse(localStorage.getItem("users")) || [];

/* ===== INFO BÁSICA ===== */
document.getElementById(
  "user"
).innerText = `Olá, ${loggedUser.name} (${loggedUser.email})`;

document.getElementById(
  "card-role"
).innerHTML = `👤 Perfil: <strong>${loggedUser.role}</strong>`;

document.getElementById(
  "card-users"
).innerHTML = `📊 Usuários cadastrados: <strong>${users.length}</strong>`;

document.getElementById(
  "card-lastlogin"
).innerHTML = `⏰ Último login: <strong>${
  loggedUser.lastLogin || "Primeiro acesso"
}</strong>`;

/* ===== PAINEL ADMIN ===== */
if (loggedUser.role === "admin") {
  document.getElementById("admin-panel").classList.remove("hidden");
  renderUsers();
}

function renderUsers() {
  const list = document.getElementById("users-list");
  list.innerHTML = "";

  users.forEach((user, index) => {
    const div = document.createElement("div");
    div.className = "user-item";

    div.innerHTML = `
      <span>${user.name} (${user.email})</span>
      ${
        user.email !== loggedUser.email
          ? `<button onclick="deleteUser(${index})">Excluir</button>`
          : `<small>Você</small>`
      }
    `;

    list.appendChild(div);
  });
}

function deleteUser(index) {
  if (!confirm("Tem certeza que deseja excluir este usuário?")) return;

  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();

  document.getElementById(
    "card-users"
  ).innerHTML = `📊 Usuários cadastrados: <strong>${users.length}</strong>`;
}

/* ===== LOGOUT ===== */
function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "index.html";
}
