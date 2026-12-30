
const express = require("express");
const router = express.Router();

const {
  registerPatient,
  loginUser
} = require("../controllers/authController");

const {
  protect
} = require("../middleware/authMiddleware");

router.post("/register", registerPatient);

router.post("/login", loginUser);

// Protected route: current logged-in user
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    message: "Authentication successful!",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

module.exports = router;
