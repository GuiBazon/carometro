const router = require("express").Router();

const verifyAdmin = require("../middlewares/verifyAdmin");

const LogController = require("../controllers/logController");

router.use(verifyAdmin);

router.get(
  "/",
  LogController.readAllLogs
);

router.get(
  "/table/:table_name",
  LogController.readLogsByTableName
);

module.exports = router;