const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { registerUser, loginUser, loginAdmin, getProfile } = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/user/login", loginUser);
router.post("/admin/login", loginAdmin);
router.get("/profile", protect, getProfile);

module.exports = router;