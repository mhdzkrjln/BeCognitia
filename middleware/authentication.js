const { verifyToken } = require("../helpers/jwt");

const authentication = (req, res, next) => {
  try {
    const bearerToken = req.headers.authorization;

    if (!bearerToken) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const token = bearerToken.split(" ")[1];

    const payload = verifyToken(token);

    req.user = payload;

    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};

module.exports = authentication;
