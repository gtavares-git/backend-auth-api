class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);

    this.name = "AppError";
    this.statusCode = statusCode;
    this.isOperational = true; // indica que é um erro esperado da aplicação

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;