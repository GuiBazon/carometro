const router = require("express").Router();

const verifyAdmin = require("../middlewares/verifyAdmin");

const CourseController = require("../controllers/courseController");

// Regular routes
router.get(
  "/me",
  CourseController.readCoursesByIdUser
);

// Admin only
router.use(verifyAdmin);

router.post(
  "/",
  CourseController.createCourse
);

router.get(
  "/",
  CourseController.readAllCourses
);

router.patch(
  "/:course_id",
  CourseController.updateCourse
);

router.delete(
  "/:course_id",
  CourseController.deleteCourse
);

router.post(
  "/:course_id/users",
  CourseController.assignUsersToCourse
);


module.exports = router;