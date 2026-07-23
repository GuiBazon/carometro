const router = require("express").Router();

const loginRateLimiter = require("../middlewares/rateLimiter");

const UserController = require("../controllers/userController");

router.post(
  "/login",
  loginRateLimiter,
  UserController.loginUser
);

module.exports = router;