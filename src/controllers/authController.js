// ===== Dependencies =====
const authService = require("../services/authService");

// ======================================================
// REGISTER CONTROLLER
// ======================================================
// Controller é responsável APENAS por:
// - Receber req
// - Chamar o service
// - Devolver resposta HTTP

async function registerController(req, res, next) {
  try {
    const { name, email, password } = req.body;

    const user = await authService.register({ name, email, password });

    return res.status(201).json({
      success: true,
      message: "User registered",
      data: user,
    });
  } catch (error) {
    next(error); // delega para o errorHandler
  }
}

// ======================================================
// LOGIN CONTROLLER
// ======================================================

async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await authService.login({ email, password });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

// ===== Exports =====
module.exports = {
  registerController,
  loginController,
};
