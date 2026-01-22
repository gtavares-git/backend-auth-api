function registerController(req, res) {
  return res.status(201).json({
    success: true,
    message: "Register endpoint OK",
  });
}

function loginController(req, res) {
  return res.status(200).json({
    success: true,
    message: "Login endpoint OK",
  });
}

module.exports = {
  registerController,
  loginController,
};
