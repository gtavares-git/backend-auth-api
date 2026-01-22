const express = require("express");
const app = express();

// ===== Middlewares globais =====
app.use(express.json());

// ===== Rotas =====
const authRoutes = require("./routes/auth");
app.use("/api/v1/auth", authRoutes);

// ===== Error Handler =====
const errorHandler = require("./middlewares/errorHandler");
app.use(errorHandler);

// ===== Server =====
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
