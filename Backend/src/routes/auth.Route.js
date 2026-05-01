const express = require("express");
const authController = require("../controllers/auth.Controller");
const userIdentify = require("../middleware/user.middleware");
const router = express.Router();

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
router.get("/get-me", userIdentify, authController.getMe)
router.post("/logout", authController.logoutUser)


module.exports = router;
