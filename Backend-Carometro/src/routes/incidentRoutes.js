const router = require("express").Router();

const verifyAdmin = require("../middlewares/verifyAdmin");

const IncidentController = require("../controllers/incidentController");

// Regular routes
router.post(
  "/",
  IncidentController.createIncident
);

router.get(
  "/student/:student_id",
  IncidentController.readIncidentsByStudentId
);

router.patch(
  "/:incident_id",
  IncidentController.updateIncident
);

router.delete(
  "/:incident_id",
  IncidentController.deleteIncident
);

// Admin only
router.use(verifyAdmin);

router.get(
  "/",
  IncidentController.readAllIncidents
);

module.exports = router;