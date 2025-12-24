# 🔐 Login System com Painel Administrativo

![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

## 💻 Preview

![Preview Login System](assets/preview.png)
![Preview Login System](assets/preview2.png)
![Preview Login System](assets/preview3.png)
![Preview Login System](assets/preview4.png)

Sistema de autenticação desenvolvido com foco em **segurança, organização e experiência do usuário**.  
O projeto conta com **controle de acesso por perfil**, **painel administrativo**, **tema claro e escuro** e **dashboard informativo**, simulando um sistema real sem uso de backend.

---

## 🚀 Tecnologias

Este projeto foi desenvolvido utilizando tecnologias fundamentais do Front-end:

- **HTML5:** Estruturação semântica das páginas (login, cadastro, dashboard e admin).
- **CSS3:** Tema Dark e Light, layout responsivo e componentes visuais modernos.
- **JavaScript (ES6+):** Autenticação, controle de sessão, gerenciamento de usuários e regras de acesso.
- **LocalStorage:** Persistência de dados no navegador.
- **Web Crypto API (SHA-256):** Hash de senhas para maior segurança.

---

## ✨ Funcionalidades

- [x] **Cadastro e Login de Usuários**
- [x] **Hash de Senhas (SHA-256)**
- [x] **Usuário Administrador Padrão**
- [x] **Controle de Acesso por Perfil (admin / user)**
- [x] **Dashboard com Cards Informativos**
- [x] **Painel Administrativo Exclusivo**
- [x] **Listagem e Exclusão de Usuários**
- [x] **Proteção de Rotas**
- [x] **Tema Claro e Escuro com Persistência**
- [x] **Logout Seguro**

---

## 👑 Acesso Administrativo

Credenciais padrão para acesso ao painel de administrador:

```txt
Login: admin
Senha: admin
```

---

**⚠️ O usuário admin não pode ser excluído do sistema.**

## 🛠️ Como usar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/alison-souza/login-system.git
```

2. Acesse o diretório do projeto:

```bash
cd login-system
```

3. Execute o projeto:

Abra o arquivo index.html em qualquer navegador moderno

---

## 📂 Estrutura do Projeto

```text
login-system/
├── css/
│   └── style.css
├── js/
│   ├── auth.js
│   ├── storage.js
│   ├── dashboard.js
│   ├── admin.js
│   └── theme.js
├── icons/
│   └── profile.png
├── index.html
├── register.html
├── dashboard.html
├── admin.html
└── README.md
```

---

## 🧪 Observações

**Projeto desenvolvido para fins de estudo e portfólio**

**Não utiliza backend ou banco de dados real**

**Simula funcionalidades comuns de sistemas corporativos**

**Ideal para demonstrar lógica, organização e boas práticas em JavaScript**
