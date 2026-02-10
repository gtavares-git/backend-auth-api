const jwt = require("jsonwebtoken");
const AppError = require("../errors/AppError");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  // 1️⃣ Verifica se o token foi enviado
  if (!authHeader) {
    throw new AppError("Token not provided", 401);
  }

  // 2️⃣ Formato: Bearer TOKEN
  const [, token] = authHeader.split(" ");

  try {
    // 3️⃣ Verifica se o token é válido
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Injeta os dados do usuário na request
    req.user = decoded;

    next();
   } catch {
  throw new AppError("Invalid token", 401);
}
}

module.exports = authMiddleware;
