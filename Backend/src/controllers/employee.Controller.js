const employeeModel = require("../models/employee.model");

async function createEmployee(req, res) {
  try {
    const { name, email, role, salary, phone, address, department } = req.body;

    // validation
    if (!name || !email || !role || !salary) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // check duplicate
    const existingEmployee = await employeeModel.findOne({ email });

    if (existingEmployee) {
      return res.status(400).json({
        message: "Employee with this email already exists",
      });
    }

    // create employee
    const employee = await employeeModel.create({
      name,
      email,
      role,
      salary,
      phone,
      address,
      department,
    });

    res.status(201).json({
      message: "Employee created successfully",
      employee,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
}

async function getAllEmployees(req, res) {
  try {
    // 1. fetch all employees
    const employees = await employeeModel.find();

    // 2. response bhejo
    return res.status(200).json({
      message: "Employees fetched successfully",
      employees,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
      error: error.message,
    });
  }
}

async function updateEmplaoyee(req, res) {
  try {
    const { id } = req.params;

    // update employee
    const employee = await employeeModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    // check employee exists
    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      message: "Employee updated successfully",
      employee,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
      error: error.message,
    });
  }
}

async function getEmployeeBy(req, res) {
  try {
    const { id } = req.params;

    const employee = await employeeModel.findById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      message: "Employee fetched successfully",
      employee,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
      error: error.message,
    });
  }
}

async function deleteEmployee(req, res) {
  try {
    const { id } = req.params;

    const employee = await employeeModel.findByIdAndDelete(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      message: "Employee deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
}

module.exports = {
  createEmployee,
  getAllEmployees,
  updateEmplaoyee,
  getEmployeeBy,
  deleteEmployee,
};
