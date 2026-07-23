const router = require("express").Router();

const verifyFirstLogin = require("../middlewares/verifyFirstLogin");
const verifyJWT = require("../middlewares/verifyJWT");


const healthRoutes = require("./healthRoutes");
const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const courseRoutes = require("./courseRoutes");
const classRoutes = require("./classRoutes");
const studentRoutes = require("./studentRoutes");
const incidentRoutes = require("./incidentRoutes");
const logRoutes = require("./logRoutes");

// Rotas públicas
router.use("/health", healthRoutes);
router.use("/auth", authRoutes);

// Rotas com regras mistas
router.use("/users", userRoutes);

// Rotas totalmente protegidas
router.use(verifyJWT);
router.use(verifyFirstLogin);
router.use("/courses", courseRoutes);
router.use("/classes", classRoutes);
router.use("/students", studentRoutes);
router.use("/incidents", incidentRoutes);
router.use("/logs", logRoutes);

module.exports = router;