const express = require("express");
require("dotenv-safe").config();
const testConnect = require("./database/testConnect");
const cors = require("cors");
const errorHandler = require("./middlewares/errorHandler");

class AppController {
  constructor() {
    this.express = express();
    this.middlewares();
    this.routes();
    this.errorHandlers()
    testConnect();
  }

  middlewares() {
    this.express.use(express.json({ limit: "10mb" })); // Muita atenção para não conflitar com o BLOB
    this.express.use(cors({
      origin: ["http://localhost:5173", "https://carometer.netlify.app", "https://web-carometro.vercel.app"],
      methods: "GET, POST, PUT, DELETE, PATCH",
      credentials: true,
      optionsSuccessStatus: 204,
    }));
  }

  routes() {
    const apiRoutes = require("./routes/index");
    this.express.use("/carometro", apiRoutes);
  }

  errorHandlers() {
    this.express.use(errorHandler);
  }
}

module.exports = new AppController().express;
