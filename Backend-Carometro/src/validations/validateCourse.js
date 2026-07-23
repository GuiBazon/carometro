module.exports = function validateCourse(
  { course_name },
  update
) {
  if (update) {
    if (!course_name) {
      throw {
        status: 400,
        message: "Nenhum campo fornecido para atualizar.",
      };
    }
  } else {
    if (!course_name) {
      throw {
        status: 400,
        message: "Todos os campos devem ser preenchidos.",
      };
    }
  }

  if (course_name && !course_name.trim()) {
    throw {
      status: 400,
      message: "Nome do curso inválido.",
    };
  }
};