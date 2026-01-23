const userRepository = require("../repositories/userRepository");
const passwordService = require("./passwordService");

async function register({ name, email, password }) {
  const userExists = userRepository.findByEmail(email);

  if (userExists) {
    throw new Error("User already exists");
  }

  const hashedPassword = await passwordService.hash(password);

  const newUser = userRepository.create({
    name,
    email,
    password: hashedPassword,
  });

  // 🚫 remove password antes de retornar
  const { password: _, ...safeUser } = newUser;

  return safeUser;
}

async function login({ email, password }) {
  const user = userRepository.findByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const passwordMatch = await passwordService.compare(
    password,
    user.password
  );

  if (!passwordMatch) {
    throw new Error("Invalid email or password");
  }

  // 🚫 remove password antes de retornar
  const { password: _, ...safeUser } = user;

  return safeUser;
}

module.exports = {
  register,
  login,
};
