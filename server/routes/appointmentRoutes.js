
const express = require("express");
const router = express.Router();

const {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  getDoctorAppointments,
  updateAppointmentStatus
} = require("../controllers/appointmentController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Book Appointment
router.post(
  "/book",
  protect,
  authorizeRoles("patient"),
  bookAppointment
);

// Get Patient Appointments
router.get(
  "/my",
  protect,
  authorizeRoles("patient"),
  getMyAppointments
);

// Cancel Appointment
router.patch(
  "/:id/cancel",
  protect,
  authorizeRoles("patient"),
  cancelAppointment
);

// Get Doctor's Appointments
router.get(
  "/doctor",
  protect,
  authorizeRoles("doctor"),
  getDoctorAppointments
);

// Update Appointment Status
router.patch(
  "/:id/status",
  protect,
  authorizeRoles("doctor"),
  updateAppointmentStatus
);

module.exports = router;
