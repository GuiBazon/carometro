const CourseService = require("../services/courseService");
const validateCourse = require("../validations/validateCourse");

module.exports = class CourseController {
  static async createCourse(req, res, next) {
    const jwt_user_id = req.user.id;
    const { course_name } = req.body;

    try {
      validateCourse(req.body, false);

      const newCourseId = await CourseService.createCourse(course_name, jwt_user_id);
      return res.status(201).json({
        error: false,
        message: "Curso criado com sucesso.",
        data: { course_id: newCourseId },
      });
    } catch (error) {
      next(error);
    }
  }

  static async assignUsersToCourse(req, res, next) {
    const jwt_user_id = req.user.id;
    const { course_id } = req.params;
    const { user_ids } = req.body; // ['uuid1', 'uuid2']

    try {
      if (
        !Array.isArray(user_ids) ||
        user_ids.length === 0 ||
        user_ids.some(id => typeof id !== "string" || !id.trim())
      ) {
        throw {
          status: 400,
          message: "Lista de usuários inválida.",
        };
      }

      await CourseService.assignUsersToCourse(course_id, user_ids, jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Professores vinculados ao curso com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async readCoursesByIdUser(req, res, next) {
    const jwt_user_id = req.user.id;

    try {
      const courses = await CourseService.readCoursesByIdUser(jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Cursos buscados com sucesso.",
        data: courses,
      });
    } catch (error) {
      next(error);
    }
  }

  static async readAllCourses(req, res, next) {
    const jwt_user_id = req.user.id;

    try {
      const courses = await CourseService.readAllCourses(jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Cursos buscados com sucesso.",
        data: courses,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateCourse(req, res, next) {
    const jwt_user_id = req.user.id;
    const { course_id } = req.params;
    const { course_name } = req.body;

    try {
      validateCourse(req.body, true);

      await CourseService.updateCourse(jwt_user_id, course_id, course_name);
      return res.status(200).json({
        error: false,
        message: "Curso atualizados com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteCourse(req, res, next) {
    const jwt_user_id = req.user.id;
    const { course_id } = req.params;

    try {
      await CourseService.deleteCourse(course_id, jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Curso e turmas vinculadas apagados com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }
};
