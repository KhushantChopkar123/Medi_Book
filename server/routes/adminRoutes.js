
const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getAllAppointments,
  updateAppointmentByAdmin,
  getAllPatients
} = require("../controllers/adminController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Dashboard Statistics
router.get(
  "/stats",
  protect,
  authorizeRoles("admin"),
  getDashboardStats
);

// Get All Appointments
router.get(
  "/appointments",
  protect,
  authorizeRoles("admin"),
  getAllAppointments
);

// Cancel Appointment
router.patch(
  "/appointments/:id/status",
  protect,
  authorizeRoles("admin"),
  updateAppointmentByAdmin
);

// Get All Patients
router.get(
  "/patients",
  protect,
  authorizeRoles("admin"),
  getAllPatients
);

module.exports = router;
