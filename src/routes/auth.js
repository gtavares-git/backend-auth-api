// ===== Dependencies =====
const express = require("express");
const router = express.Router();

// ===== Middlewares =====
const validateRegister = require("../middlewares/validateRegister");

// ===== Controllers =====
const {
  registerController,
  loginController,
} = require("../controllers/authController");

// ======================================================
// AUTH ROUTES
// Prefixo real: /api/v1/auth
// ======================================================

// 📝 Register user
// POST /api/v1/auth/register
router.post("/register", validateRegister, registerController);

// 🔐 Login user
// POST /api/v1/auth/login
router.post("/login", loginController);

// ===== Exports =====
module.exports = router;
