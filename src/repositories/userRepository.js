// ===== Node Modules =====
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// ===== File Path Configuration =====
// O repository sabe ONDE o dado está salvo.
// NINGUÉM fora daqui sabe disso.
const usersFilePath = path.join(__dirname, "../../storage/users.json");

// ======================================================
// Internal Helpers (privados do repository)
// ======================================================

// Garante que o arquivo exista
function ensureFileExists() {
  if (!fs.existsSync(usersFilePath)) {
    fs.writeFileSync(usersFilePath, JSON.stringify([]));
  }
}

// Lê o arquivo e converte para objeto JS
function readUsersFile() {
  ensureFileExists();

  const data = fs.readFileSync(usersFilePath, "utf-8");
  return JSON.parse(data);
}

// Salva o array de usuários no arquivo
function writeUsersFile(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

// ======================================================
// Repository Functions (interface pública)
// ======================================================

// Busca usuário pelo email
function findByEmail(email) {
  const users = readUsersFile();
  return users.find((user) => user.email === email);
}

// Cria um novo usuário no "banco"
function create({ name, email, password }) {
  const users = readUsersFile();

  // 🧠 O REPOSITORY cria a entidade persistida
  // Service NÃO decide id, createdAt, etc.
  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  writeUsersFile(users);

  return newUser;
}

// ======================================================
// Exports
// ======================================================
module.exports = {
  findByEmail,
  create,
};
