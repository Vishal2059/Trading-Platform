const express = require("express");
const router = express.Router();
const { Login, Signup, Me, Logout } = require("../Controllers/AuthController");

router.post("/login", Login);
router.post("/signup", Signup);
router.get("/me", Me);
router.get("/logout", Logout);

module.exports = router;