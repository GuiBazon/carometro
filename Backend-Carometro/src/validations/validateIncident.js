module.exports = function validateIncident(
  {
    incident_type,
    incident_description,
    fk_student_id,
  },
  update
) {
  if (update) {
    if (
      !incident_type &&
      incident_description === undefined &&
      !fk_student_id
    ) {
      throw {
        status: 400,
        message: "Nenhum campo fornecido para atualizar.",
      };
    }
  } else {
    if (!incident_type || !fk_student_id) {
      throw {
        status: 400,
        message: "Todos os campos obrigatórios devem ser preenchidos.",
      };
    }
  }

  const allowedTypes = [
    "Uniforme",
    "Celular",
    "Atraso",
    "Bullying",
    "Outros",
  ];

  if (
    incident_type &&
    !allowedTypes.includes(incident_type)
  ) {
    throw {
      status: 400,
      message: "Tipo de ocorrência inválido.",
    };
  }

  if (
    incident_description !== undefined &&
    typeof incident_description !== "string"
  ) {
    throw {
      status: 400,
      message: "Descrição inválida.",
    };
  }

  if (
    typeof incident_description === "string" &&
    incident_description.trim().length > 1000
  ) {
    throw {
      status: 400,
      message: "Descrição muito longa.",
    };
  }

  if (
    typeof incident_description === "string" &&
    !incident_description.trim() &&
    incident_description !== ""
  ) {
    throw {
      status: 400,
      message: "Descrição inválida.",
    };
  }
};