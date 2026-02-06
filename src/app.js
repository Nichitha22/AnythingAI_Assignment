const express = require("express");
const cors = require("cors");
const path = require("path");
const helmet = require("helmet");

const authRoutes = require("./routes/auth.routes.js");
const taskRoutes = require("./routes/task.routes.js");

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");


const app = express();
const errorMiddleware = require("./middleware/error.middleware");
app.use(errorMiddleware);


app.use(cors());
app.use(helmet());

app.use(express.json());
// ✅ Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.get("/", (req, res) => {
  res.send("API is running");
});

module.exports = app;
