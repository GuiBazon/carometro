const router = require("express").Router();
const multer = require("multer");
const upload = multer();

const verifyJWT = require("../middlewares/verifyJWT");
const verifyAdmin = require("../middlewares/verifyAdmin");
const verifyFirstLogin = require("../middlewares/verifyFirstLogin");

const UserController = require("../controllers/userController");

router.use(verifyJWT);

// Logged user
router.patch(
  "/me/password",
  upload.single("user_picture"),
  UserController.updateUserPassword
);

router.use(verifyFirstLogin);

// Admin only
router.use(verifyAdmin);

router.post(
  "/",
  UserController.createUser
);

router.get(
  "/",
  UserController.readAllUsers
);

router.patch(
  "/:user_id",
  UserController.updateUser
);

router.delete(
  "/:user_id",
  UserController.deleteUser
);

router.patch(
  "/:user_id/reset-password",
  UserController.resetPassword
);

module.exports = router;