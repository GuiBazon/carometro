function verifyAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({
      error: true,
      message: "Usuário não identificado no token.",
    });
  }

  if (req.user.type !== "admin") {
    return res.status(403).json({
      error: true,
      message: "Acesso negado. Apenas administradores podem realizar esta ação.",
    });
  }
  next();
}

module.exports = verifyAdmin;
