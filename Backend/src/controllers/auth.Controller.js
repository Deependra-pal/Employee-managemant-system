const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const blackListModel = require("../models/blacklist.model");

async function registerUser(req, res) {
  try {
    const { username, email, password } = req.body;

    // basic validation
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    //  check existing user
    const userAlreadyExit = await userModel.findOne({
      $or: [{ username }, { email }],
    });

    if (userAlreadyExit) {
      if (userAlreadyExit.username === username) {
        return res.status(400).json({
          message: "username already exits ",
        });
      }
      if (userAlreadyExit.email === email) {
        return res.status(400).json({
          meessage: "email already exits",
        });
      }
    }

    // hash password
    const hashPassword = await bcrypt.hash(password, 10);

    //create user
    const user = await userModel.create({
      username,
      password: hashPassword,
      email,
    });

    // generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    // set cookie
    res.cookie("token", token);

    res.status(201).json({
      message: "User register sucessfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "server err",
      error: error.message,
    });
  }
}

async function loginUser(req, res) {
  const { username, email, password } = req.body;
  try {
    // basic validation
    if ((!username && !email) || !password) {
      return res.status(400).json({
        message: "username/email and password required",
      });
    }

    // find user
    const user = await userModel
      .findOne({
        $or: [{ username }, { email }],
      })
      .select("+password");

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // compare password
    const isMatchPassword = await bcrypt.compare(password, user.password);

    if (!isMatchPassword) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    // set cookie
    res.cookie("token", token, {
      httpOnly: true,
    });

    res.status(200).json({
      message: "User login sucessfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "server error",
      error: error.message,
    });
  }
}

async function getMe(req, res) {
  try {
    const Id = req.user.id;

    const user = await userModel.findById(Id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
}

async function logoutUser(req, res) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // add token to blacklist
    await blackListModel.create({
      token,
    });

    // clear cookie
    res.clearCookie("token");

    res.status(200).json({
      message: "Logout successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "server error",
      error: error.message,
    });
  }
}

module.exports = {
  registerUser,
  loginUser,
  getMe,
  logoutUser,
};
