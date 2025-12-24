const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

if (!loggedUser || loggedUser.role !== "admin") {
  alert("Acesso restrito!");
  window.location.href = "dashboard.html";
}

const users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById(
  "admin-info"
).innerText = `Administrador: ${loggedUser.name}`;

function renderUsers() {
  const list = document.getElementById("users-list");
  list.innerHTML = "";

  users.forEach((user, index) => {
    const div = document.createElement("div");
    div.className = "user-item";

    div.innerHTML = `
      <span>
        ${user.name} (${user.email})<br>
        <small>Perfil: ${user.role}</small>
      </span>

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
  if (!confirm("Deseja realmente excluir este usuário?")) return;

  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  renderUsers();
}

function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "index.html";
}

function goBack() {
  window.location.href = "dashboard.html";
}

renderUsers();
