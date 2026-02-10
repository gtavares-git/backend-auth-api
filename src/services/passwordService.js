// ===== Dependencies =====
const bcrypt = require("bcrypt");

// ===== Config =====
// Custo da criptografia (quanto maior, mais seguro e mais pesado)
const SALT_ROUNDS = 10;

// ======================================================
// HASH PASSWORD
// Responsável por transformar senha em hash seguro
// ======================================================
async function hash(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

// ======================================================
// COMPARE PASSWORDS
// Compara senha digitada com senha criptografada
// ======================================================
async function compare(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}

// ===== Exports =====
module.exports = {
  hash,
  compare,
};
