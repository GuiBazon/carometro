function isValidPassword(password) {
  if (process.env.SKIP_VALIDATORS === "true") return true;

  // Regex: 
  // (?=.*[a-z])   -> Pelo menos uma letra minúscula
  // (?=.*[A-Z])   -> Pelo menos uma letra maiúscula
  // (?=.*[\W_])   -> Pelo menos um caractere especial (não-alfanumérico ou underline)
  // .{8,}         -> Mínimo de 8 caracteres no total
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;
  
  return passwordRegex.test(password);
}

module.exports = {
  isValidPassword,
};