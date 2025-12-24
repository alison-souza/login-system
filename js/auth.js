async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

(async function createDefaultAdmin() {
  const users = getUsers();

  const adminExists = users.some((u) => u.email === "admin");

  if (!adminExists) {
    const hashedPassword = await hashPassword("admin");

    users.push({
      name: "Administrador",
      email: "admin",
      password: hashedPassword,
      role: "admin",
      lastLogin: null,
    });

    saveUsers(users);
    console.log("Usuário admin criado com sucesso");
  }
})();

// ================== CADASTRO ==================
async function register() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  if (!name || !email || !password) {
    msg.textContent = "Preencha todos os campos.";
    return;
  }

  const users = getUsers();

  if (users.some((u) => u.email === email)) {
    msg.textContent = "Email já cadastrado.";
    return;
  }

  const hashedPassword = await hashPassword(password);

  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password: hashedPassword,
    role: users.length === 0 ? "admin" : "user",
    createdAt: new Date().toISOString(),
    lastLogin: null,
  };

  users.push(newUser);
  saveUsers(users);

  msg.style.color = "#4caf50";
  msg.textContent = "Cadastro realizado com sucesso!";
}

// ================== LOGIN ==================
async function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  const users = getUsers();
  const hashedPassword = await hashPassword(password);

  const user = users.find(
    (u) => u.email === email && u.password === hashedPassword
  );

  if (!user) {
    msg.textContent = "Email ou senha inválidos.";
    return;
  }

  user.lastLogin = new Date().toLocaleString("pt-BR");
  saveUsers(users);

  localStorage.setItem(
    "loggedUser",
    JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      lastLogin: user.lastLogin,
    })
  );

  window.location.href = "dashboard.html";
}
