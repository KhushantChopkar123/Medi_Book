
const express = require("express");
const router = express.Router();

const {
  createDoctor,
  getAllDoctors,
  deactivateDoctor
} = require("../controllers/doctorController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Get all active doctors
router.get("/", getAllDoctors);

// Admin only: Create doctor
router.post("/", protect, authorizeRoles("admin"), createDoctor);

// Admin only: Deactivate doctor
router.patch(
  "/:id/deactivate",
  protect,
  authorizeRoles("admin"),
  deactivateDoctor
);

module.exports = router;

