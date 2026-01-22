function validateRegister(req, res, next) {
  const { email, password } = req.body;

  // body obrigatório
  if (!req.body) {
    return res.status(400).json({
      success: false,
      error: "Request body is required",
    });
  }

  // email
  if (typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({
      success: false,
      error: "Email inválido",
    });
  }

  // password
  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({
      success: false,
      error: "Senha deve ter no mínimo 6 caracteres",
    });
  }

  // normalização
  req.body.email = email.trim().toLowerCase();

  next();
}

module.exports = validateRegister;
