const router = require("express").Router();
const multer = require("multer");
const upload = multer();

const verifyAdmin = require("../middlewares/verifyAdmin");

const StudentController = require("../controllers/studentController");

// Regular routes
router.get(
  "/class/:class_id",
  StudentController.readStudentByClassId
);

// Admin only
router.use(verifyAdmin);

router.get(
  "/",
  StudentController.readAllStudents
);

router.post(
  "/",
  upload.single("student_picture"),
  StudentController.createStudent
);

router.patch(
  "/:student_id",
  upload.single("student_picture"),
  StudentController.updateStudent
);

router.delete(
  "/:student_id",
  StudentController.deleteStudent
);

module.exports = router;