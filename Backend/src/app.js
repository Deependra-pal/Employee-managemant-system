const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

const router = require("./routes/auth.Route")
const employeeRouter = require("./routes/employee.routes")

app.use("/api/auth", router);
app.use("/api" , employeeRouter)

module.exports = app;
