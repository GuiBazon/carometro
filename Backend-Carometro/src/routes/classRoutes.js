const router = require("express").Router();

const verifyAdmin = require("../middlewares/verifyAdmin");

const ClassController = require("../controllers/classController");

// Regular routes
router.get(
  "/me",
  ClassController.readClassesByIdUser
);

// Admin only
router.use(verifyAdmin);

router.post(
  "/",
  ClassController.createClass
);

router.get(
  "/",
  ClassController.readAllClasses
);

router.get(
  "/course/:course_id",
  ClassController.readClassesByIdCourse
);

router.patch(
  "/:class_id",
  ClassController.updateClass
);

router.delete(
  "/:class_id",
  ClassController.deleteClass
);

module.exports = router;