
const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getMe
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Public login
router.post("/login", login);

// Only authenticated admins can create users
router.post("/register", authMiddleware, adminMiddleware, register);

// Get currently logged-in user
router.get("/me", authMiddleware, getMe);

module.exports = router;
