// ===== Dependencies =====
const express = require("express");
const router = express.Router();

// ===== Middlewares =====
const validateRegister = require("../middlewares/validateRegister");

// ===== Controllers =====
const {
  registerController,
  loginController,
  meController,
} = require("../controllers/authController");

// ======================================================
// AUTH ROUTES
// Prefixo real: /api/v1/auth
// ======================================================

const authMiddleware = require("../middlewares/authMiddleware");

// 📝 Register user
// POST /api/v1/auth/register
router.post("/register", validateRegister, registerController);

// 🔐 Login user
// POST /api/v1/auth/login
router.post("/login", loginController);

// GET /api/v1/auth/me  (rota protegida)
router.get("/me", authMiddleware, meController);

// ===== Exports =====
module.exports = router;
