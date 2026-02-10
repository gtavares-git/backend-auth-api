// ===== Dependencies =====
const userRepository = require("../repositories/userRepository");
const passwordService = require("./passwordService");
const AppError = require("../errors/AppError");

// ======================================================
// REGISTER SERVICE
// Regra de negócio do cadastro
// ======================================================
async function register({ name, email, password }) {
  // 1️⃣ Regra: email não pode existir
  const userExists = userRepository.findByEmail(email);

  if (userExists) {
    throw new AppError("User already exists", 409);
  }

  // 2️⃣ Regra: senha SEMPRE deve ser criptografada
  const hashedPassword = await passwordService.hash(password);

  // 3️⃣ Persistência (repository)
  const newUser = userRepository.create({
    name,
    email,
    password: hashedPassword,
  });

  // 4️⃣ Contrato de saída do service (nunca vaza password)
  return {
    name: newUser.name,
    email: newUser.email,
  };
}

// ======================================================
// LOGIN SERVICE
// Regra de negócio do login
// ======================================================
async function login({ email, password }) {
  // 1️⃣ Regra: usuário precisa existir
  const user = userRepository.findByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // 2️⃣ Regra: senha precisa bater
  const passwordMatch = await passwordService.compare(
    password,
    user.password
  );

  if (!passwordMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  // 3️⃣ Contrato de saída do service
  return {
    name: user.name,
    email: user.email,
  };
}

// ===== Exports =====
module.exports = {
  register,
  login,
};
