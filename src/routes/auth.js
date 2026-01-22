const express = require("express");
const router = express.Router();

// ===== Middlewares =====
const validateRegister = require("../middlewares/validateRegister");

// ===== Controllers =====
const {
  registerController,
  loginController,
} = require("../controllers/authController");


// ===== Auth Routes =====

// POST /api/v1/auth/register
router.post("/register", validateRegister, registerController);

// POST /api/v1/auth/login
router.post("/login", loginController);

module.exports = router;
