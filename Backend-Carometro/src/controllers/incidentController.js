const IncidentService = require("../services/incidentService");
const validateIncident = require("../validations/validateIncident");

module.exports = class IncidentController {
  static async createIncident(req, res, next) {
    const jwt_user_id = req.user.id;
    const { incident_type, incident_description, fk_student_id } = req.body;
    
    try {
      validateIncident(req.body, false);

      await IncidentService.createIncident(
        incident_type,
        incident_description,
        fk_student_id,
        jwt_user_id,
      );
      return res.status(201).json({
        error: false,
        message: "Ocorrência criada com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async readAllIncidents(req, res, next) {
    try {
      const incidents = await IncidentService.readAllIncidents();
      return res.status(200).json({
        error: false,
        message: "Ocorrências buscadas com sucesso.",
        data: incidents,
      });
    } catch (error) {
      next(error);
    }
  }

  static async readIncidentsByStudentId(req, res, next) {
    const { student_id } = req.params;
    try {
      const incidents = await IncidentService.readIncidentsByStudentId(student_id);
      return res.status(200).json({
        error: false,
        message: "Ocorrências buscadas com sucesso.",
        data: incidents,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateIncident(req, res, next) {
    const jwt_user_id = req.user.id;
    const { incident_id } = req.params;
    const { incident_type, incident_description, fk_student_id } = req.body;

    try {
      validateIncident(req.body, true);

      await IncidentService.updateIncident(
        incident_id,
        incident_type,
        incident_description,
        fk_student_id,
        jwt_user_id
      );
      return res.status(200).json({
        error: false,
        message: "Ocorrência atualizada com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteIncident(req, res, next) {
    const jwt_user_id = req.user.id;
    const { incident_id } = req.params;
    try {
      await IncidentService.deleteIncident(incident_id, jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Ocorrência deletada com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }
};
