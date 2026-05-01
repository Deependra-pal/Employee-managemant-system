const express = require("express");

const {
  createEmployee,
  getAllEmployees,
  updateEmplaoyee,
  getEmployeeBy,
  deleteEmployee,
} = require("../controllers/employee.Controller");
const userIdentify = require("../middleware/user.middleware");

const employeeRouter = express.Router();

employeeRouter.post("/employee", userIdentify, createEmployee);
employeeRouter.get("/employee", userIdentify, getAllEmployees);
employeeRouter.put("/employee/:id", userIdentify, updateEmplaoyee);
employeeRouter.get("/employee/:id", userIdentify, getEmployeeBy);
employeeRouter.delete("/employee/:id", userIdentify, deleteEmployee);

module.exports = employeeRouter;
