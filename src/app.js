// ===== Environment Variables =====
require("dotenv").config();

// ===== Dependencies =====
const express = require("express");

// ===== App Initialization =====
const app = express();

// ===== Global Middlewares =====
// Permite que a API entenda JSON no body das requisições
app.use(express.json());

// ===== Routes =====
const authRoutes = require("./routes/auth");
app.use("/api/v1/auth", authRoutes);

// ===== Error Handling Middleware (SEMPRE por último) =====
const errorHandler = require("./middlewares/errorHandler");
app.use(errorHandler);

// ===== Server Initialization =====
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
