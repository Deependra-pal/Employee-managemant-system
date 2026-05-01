const jwt = require("jsonwebtoken");
const BlackListToken = require("../models/blacklist.model");

async function userIdentify(req, res, next) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // verify token first
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // check blacklist
    const isBlackListToken = await BlackListToken.findOne({ token });

    if (isBlackListToken) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    // attach user
    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}

module.exports = userIdentify;
