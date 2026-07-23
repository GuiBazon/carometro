const UserService = require("../services/userService");
const validateUser = require("../validations/validateUser");
const {
  normalizeEmail,
  isValidEmail,
} = require("../utils/validators/emailValidator");
const {
  normalizeCPF
} = require("../utils/validators/cpfValidator");

module.exports = class UserController {
  static async createUser(req, res, next) {
    const jwt_user_id = req.user.id;
    req.body.user_cpf = normalizeCPF(req.body.user_cpf || "");
    req.body.user_email = normalizeEmail(req.body.user_email || ""); // Normaliza diretamente o req.body
    const { user_name, user_cpf, user_email, user_type } = req.body;
    
    try {
      validateUser(req.body, false);
      const result = await UserService.createUser(user_name, user_cpf, user_email, user_type, jwt_user_id);
      
      return res.status(201).json({
        error: false,
        message: result.warning || result.message,
      });
    } catch (error) {
      next(error);
    }
  }

  static async readAllUsers(req, res, next) {
    try {
      const users = await UserService.readAllUsers();
      return res.status(200).json({
        error: false,
        message: "Usuários buscados com sucesso.",
        data: users,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateUser(req, res, next) {
    const jwt_user_id = req.user.id;
    const { user_id } = req.params;
    if (req.body.user_email) {
      req.body.user_email = normalizeEmail(req.body.user_email);
    }
    const { user_name, user_email, user_type } = req.body;

    try {
      validateUser(req.body, true);

      await UserService.updateUser(
        user_id,
        user_name,
        user_email,
        user_type,
        jwt_user_id
      );
      return res.status(200).json({
        error: false,
        message: "Usuário atualizado com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateUserPassword(req, res, next) {
    const jwt_user_id = req.user.id;
    const { password, user_password } = req.body;
    const user_picture = req.file ? req.file.buffer : null;

    try {
      if (!password || !user_password) {
        throw {
          status: 400,
          message: "Todos os campos devem ser preenchidos.",
        };
      }

      const result = await UserService.updateUserPassword(jwt_user_id, password, user_password, user_picture);
      return res.status(200).json({
        error: false,
        message: "Usuário atualizado com sucesso.",
        token: result.token,
      });
    } catch (error) {
      next(error);
    }
  }

  static async resetPassword(req, res, next) {
    const jwt_user_id = req.user.id;
    const { user_id } = req.params;

    try {
      const result = await UserService.resetPassword(user_id, jwt_user_id);
      return res.status(200).json({
        error: false,
        message: result.warning || result.message
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteUser(req, res, next) {
    const jwt_user_id = req.user.id;
    const { user_id } = req.params;
    try {
      await UserService.deleteUser(user_id, jwt_user_id);
      return res.status(200).json({
        error: false,
        message: "Usuário deletado com sucesso.",
      });
    } catch (error) {
      next(error);
    }
  }

  static async loginUser(req, res, next) {
    req.body.user_email = normalizeEmail(req.body.user_email || "");
    const { user_email, user_password } = req.body;
    
    try {

      if (!user_email || !user_password) {
        throw {
          status: 400,
          message: "Todos os campos devem ser preenchidos.",
        };
      }

      if (!isValidEmail(user_email)) {
        throw {
          status: 400,
          message: "Email inválido.",
        };
      }

      const { user, token } = await UserService.loginUser(
        user_email,
        user_password,
      );
      return res.status(200).json({
        error: false,
        message: "Login efetuado com sucesso.",
        data: {
          user, 
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }
};
