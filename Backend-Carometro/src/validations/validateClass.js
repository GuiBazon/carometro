module.exports = function validateClass(
  { class_name, course_id },
  update
) {
  if (update) {
    if (!class_name) {
      throw {
        status: 400,
        message: "Nenhum campo fornecido para atualizar.",
      };
    }
  } else {
    if (!class_name || !course_id) {
      throw {
        status: 400,
        message: "Todos os campos devem ser preenchidos.",
      };
    }
  }

  if (class_name && !class_name.trim()) {
    throw {
      status: 400,
      message: "Nome da turma inválido.",
    };
  }
};