const authService = require("../services/authService");

// ======================================================
// REGISTER CONTROLLER
// ======================================================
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
    next(error);
  }
}

// ======================================================
// LOGIN CONTROLLER (V3)
// ======================================================
async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;

    const { user, token } = await authService.login({ email, password });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function meController(req, res, next) {
  try {
    return res.status(200).json({
      success: true,
      data: req.user,
    });
  } catch (error) {
    next(error);
  }
}


module.exports = {
  registerController,
  loginController,
  meController,
};

