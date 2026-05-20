const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { store, isUsingMongo } = require("../data/localStore");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET || "local-dev-secret");
      const localUser = store.users.find((item) => item._id === decoded.id);

      if (localUser) {
        req.user = {
          _id: localUser._id,
          name: localUser.name,
          email: localUser.email,
          role: localUser.role,
          isLocal: true
        };
        return next();
      }

      if (!isUsingMongo()) {
        return res.status(401).json({ message: "User not found" });
      }

      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      next();
    } catch (error) {
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  } else {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

module.exports = protect;
