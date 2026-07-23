const ClassService = require("../services/classService");
const validateClass = require("../validations/validateClass");

module.exports = class ClassController {
  
  static async createClass(req, res, next) {
    const jwt_user_id = req.user.id;
    const { class_name, course_id } = req.body;

    try {
      validateClass(req.body, false);

      const newClassId = await ClassService.createClass(class_name, course_id, jwt_user_id);
      return res.status(201).json({
        error: false,
        message: "Turma criada com sucesso.",
        data: { class_id: newClassId }
      });
    } catch (error) {
      next(error);
    }
  }

  static async readAllClasses(req, res, next) {
    try {
      const classes = await ClassService.readAllClasses();
      return res.status(200).json({
        error: false,
        message: "Turmas buscadas com sucesso.",
        data: classes
      });
    } catch (error) {
      next(error);
    }
  }

  static async readClassesByIdUser(req, res, next) {
    const jwt_user_id = req.user.id;

    try {
      const classes = await ClassService.readClassesByIdUser(jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Turmas buscadas com sucesso.",
        data: classes
      });
    } catch (error) {
      next(error);
    }
  }

  static async readClassesByIdCourse(req, res, next) {
    const { course_id } = req.params;

    try {
      const classes = await ClassService.readClassesByIdCourse(course_id);
      return res.status(200).json({
        error: false,
        message: "Turmas buscadas com sucesso.",
        data: classes
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateClass(req, res, next) {
    const jwt_user_id = req.user.id;
    const { class_id } = req.params;
    const { class_name } = req.body;

    try {
      validateClass(req.body, true);

      await ClassService.updateClass(jwt_user_id, class_id, class_name);
      return res.status(200).json({
        error: false,
        message: "Turma atualizada com sucesso."
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteClass(req, res, next) {
    const jwt_user_id = req.user.id;
    const { class_id } = req.params;

    try {
      await ClassService.deleteClass(jwt_user_id, class_id);
      return res.status(200).json({
        error: false,
        message: "Turma deletada com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }
};
