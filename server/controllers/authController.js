const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const { store, isUsingMongo } = require("../data/localStore");

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  token: generateToken(user._id)
});

const findLocalUser = (email) => store.users.find((user) => user.email === email.toLowerCase());

// @desc Register user
// @route POST /api/auth/register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!isUsingMongo()) {
      const normalizedEmail = email.toLowerCase();
      const userExists = store.users.find((user) => user.email === normalizedEmail);

      if (userExists) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = {
        _id: `user-${Date.now()}`,
        name,
        email: normalizedEmail,
        password: await bcrypt.hash(password, 10),
        role: "user"
      };

      store.users.push(user);
      return res.status(201).json(publicUser(user));
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user"
    });

    res.status(201).json(publicUser(user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Login user for user portal
// @route POST /api/auth/user/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!isUsingMongo()) {
      const user = findLocalUser(email);

      if (!user || user.role !== "user" || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      return res.json(publicUser(user));
    }

    const user = await User.findOne({ email });

    if (!user) {
      const localUser = findLocalUser(email);

      if (localUser?.role === "user" && await bcrypt.compare(password, localUser.password)) {
        return res.json(publicUser(localUser));
      }

      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.role !== "user") {
      return res.status(403).json({ message: "Please use admin login for admin accounts" });
    }

    if (await bcrypt.compare(password, user.password)) {
      return res.json(publicUser(user));
    }

    res.status(401).json({ message: "Invalid email or password" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Login user for admin portal
// @route POST /api/auth/admin/login
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!isUsingMongo()) {
      const user = findLocalUser(email);

      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      if (user.role !== "admin") {
        return res.status(403).json({ message: "Admin access only" });
      }

      if (await bcrypt.compare(password, user.password)) {
        return res.json(publicUser(user));
      }

      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      const localUser = findLocalUser(email);

      if (localUser?.role === "admin" && await bcrypt.compare(password, localUser.password)) {
        return res.json(publicUser(localUser));
      }

      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Admin access only" });
    }

    if (await bcrypt.compare(password, user.password)) {
      return res.json(publicUser(user));
    }

    res.status(401).json({ message: "Invalid email or password" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get current user profile
// @route GET /api/auth/profile
const getProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    res.json({
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, loginAdmin, getProfile };
