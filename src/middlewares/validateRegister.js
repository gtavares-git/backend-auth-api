const AppError = require("../errors/AppError");

function validateRegister(req, res, next) {
  const { name, email, password } = req.body;

  // name obrigatório e válido
  if (typeof name !== "string" || name.trim().length < 2) {
    throw new AppError("Name must be at least 2 characters", 400);
  }

  // email obrigatório e válido
  if (
    typeof email !== "string" ||
    !email.includes("@") ||
    email.trim().length < 5
  ) {
    throw new AppError("Invalid email", 400);
  }

  // password obrigatório e válido
  if (typeof password !== "string" || password.trim().length < 6) {
    throw new AppError("Password must be at least 6 characters", 400);
  }

  // ✅ NORMALIZAÇÃO (parte mais importante)
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.password = password.trim();

  next();
}

module.exports = validateRegister;
