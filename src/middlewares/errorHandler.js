function errorHandler(err, req, res, next) {
  console.error(err);

  return res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || "Erro interno do servidor",
  });
}

module.exports = errorHandler;
