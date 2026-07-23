const StudentService = require("../services/studentService");
const validateStudent = require("../validations/validateStudent");
const { normalizeCPF } = require("../utils/validators/cpfValidator");

module.exports = class StudentController {
  static async createStudent(req, res, next) {
    const jwt_user_id = req.user.id;
    req.body.student_cpf = normalizeCPF(req.body.student_cpf || "");
    const { student_cpf, student_name, fk_class_id } = req.body;
    const student_picture = req.file ? req.file.buffer : null;

    try {
      validateStudent(req.body, false);

      await StudentService.createStudent(
        student_cpf,
        student_name,
        fk_class_id,
        jwt_user_id,
        student_picture,
      );
      return res.status(201).json({
        error: false,
        message: "Aluno criado com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async readAllStudents(req, res, next) {
    try {
      const students = await StudentService.readAllStudents();
      return res.status(200).json({
        error: false,
        message: "Alunos buscados com sucesso.",
        data: students,
      });
    } catch (error) {
      next(error);
    }
  }

  static async readStudentByClassId(req, res, next) {
    const jwt_user_id = req.user.id;
    const jwt_user_type = req.user.type;
    const { class_id } = req.params;

    try {
      const students = await StudentService.readStudentByClassId(
        jwt_user_id,
        jwt_user_type,
        class_id,
      );
      return res.status(200).json({
        error: false,
        message: "Alunos buscados com sucesso.",
        data: students,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateStudent(req, res, next) {
    const jwt_user_id = req.user.id;
    const { student_id } = req.params;
    if (req.body.student_cpf) {
      req.body.student_cpf = normalizeCPF(req.body.student_cpf);
    }
    const { student_cpf, student_name, fk_class_id } = req.body;
    const student_picture = req.file ? req.file.buffer : null;

    try {
      validateStudent(req.body, true);

      await StudentService.updateStudent(
        jwt_user_id,
        student_id,
        student_cpf,
        student_name,
        fk_class_id,
        student_picture,
      );
      return res.status(200).json({
        error: false,
        message: "Aluno atualizado com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteStudent(req, res, next) {
    const jwt_user_id = req.user.id;
    const { student_id } = req.params;

    try {
      await StudentService.deleteStudent(student_id, jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Aluno deletado com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }
};
