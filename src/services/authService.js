// ===== Dependencies =====
const userRepository = require("../repositories/userRepository");
const passwordService = require("./passwordService");
const tokenService = require("./tokenService");
const AppError = require("../errors/AppError");

// ======================================================
// REGISTER SERVICE
// ======================================================
async function register({ name, email, password }) {
  const userExists = userRepository.findByEmail(email);

  if (userExists) {
    throw new AppError("User already exists", 409);
  }

  const hashedPassword = await passwordService.hash(password);

  const newUser = userRepository.create({
    name,
    email,
    password: hashedPassword,
  });

  return {
    name: newUser.name,
    email: newUser.email,
  };
}

// ======================================================
// LOGIN SERVICE (V3)
// ======================================================
async function login({ email, password }) {
  // 1️⃣ Usuário precisa existir
  const user = userRepository.findByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // 2️⃣ Senha precisa bater
  const passwordMatch = await passwordService.compare(
    password,
    user.password
  );

  if (!passwordMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  // 3️⃣ Geração do JWT (a sessão da API)
  const token = tokenService.generateToken({
    id: user.id,
    email: user.email,
  });

  // 4️⃣ Novo contrato de saída
  return {
    user: {
      name: user.name,
      email: user.email,
    },
    token,
  };
}

// ===== Exports =====
module.exports = {
  register,
  login,
};
