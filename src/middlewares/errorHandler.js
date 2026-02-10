const AppError = require("../errors/AppError");

function errorHandler(err, req, res, next) {
  // ✅ Erros conhecidos da aplicação (regras de negócio, validação, etc)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  // ❌ Erros inesperados (bugs)
  console.error("UNEXPECTED ERROR:", err);

  return res.status(500).json({
    success: false,
    error: "Internal server error",
  });
}

module.exports = errorHandler;
