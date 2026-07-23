const {
  isValidEmail,
  hasAllowedDomain,
} = require("../utils/validators/emailValidator");
const {
  normalizeCPF,
  isValidCPF,
} = require("../utils/validators/cpfValidator");
module.exports = function validateUser(
  { user_name, user_cpf, user_email, user_password, user_type },
  update,
) {
  if (update) {
    if (!user_name && !user_email && !user_type) {
      throw {
        status: 400,
        message: "Nenhum campo fornecido para atualizar.",
      };
    }
  } else {
    if (!user_name || !user_cpf || !user_email || !user_type) {
      throw {
        status: 400,
        message: "Todos os campos devem ser preenchidos.",
      };
    }
  }
  if (user_cpf) {
  user_cpf = normalizeCPF(user_cpf);

  if (!isValidCPF(user_cpf)) {
    throw {
      status: 400,
      message: "CPF inválido.",
    };
  }
}
  if (user_email) {
    if (!isValidEmail(user_email)) {
      throw {
        status: 400,
        message: "Email inválido.",
      };
    }

    if (!hasAllowedDomain(user_email)) {
      throw {
        status: 400,
        message: "Domínio de email não permitido.",
      };
    }
  }
  if (user_type && user_type !== "admin" && user_type !== "regular") {
    throw {
      status: 400,
      message: "Tipo de usuário inválido.",
    };
  }
};
