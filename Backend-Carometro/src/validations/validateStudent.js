const {
  normalizeCPF,
  isValidCPF,
} = require("../utils/validators/cpfValidator");

module.exports = function validateStudent(
  { student_cpf, student_name, fk_class_id, student_picture },
  update,
) {
  if (update) {
    if (!student_cpf && !student_name && !fk_class_id && student_picture === undefined) {
      throw {
        status: 400,
        message: "Nenhum campo fornecido para atualizar.",
      };
    }
  } else {
    if (!student_cpf || !student_name || !fk_class_id) {
      throw {
        status: 400,
        message: "Todos os campos devem ser preenchidos.",
      };
    }
  }

  if (student_cpf) {
    const normalizedCPF = normalizeCPF(student_cpf);

    if (!isValidCPF(normalizedCPF)) {
      throw {
        status: 400,
        message: "CPF inválido.",
      };
    }
  }

  if (student_name && !student_name.trim()) {
    throw {
      status: 400,
      message: "Nome inválido.",
    };
  }
};
