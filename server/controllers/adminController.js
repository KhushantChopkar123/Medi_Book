
const User = require("../models/User");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");

// Get Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalDoctors = await Doctor.countDocuments({
      isActive: true
    });

    const totalPatients = await User.countDocuments({
      role: "patient"
    });

    const totalAppointments = await Appointment.countDocuments();

    res.status(200).json({
      totalDoctors,
      totalPatients,
      totalAppointments
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard statistics.",
      error: error.message
    });
  }
};

// Get All Appointments (Admin)
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name email")
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email"
        }
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: appointments.length,
      appointments
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all appointments.",
      error: error.message
    });
  }
};

// Update Appointment Status (Admin)
const updateAppointmentByAdmin = async (req, res) => {
  try {
    const { status } = req.body;

    if (status !== "cancelled") {
      return res.status(400).json({
        message: "Admin can only cancel appointments."
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found."
      });
    }

    if (["completed", "cancelled"].includes(appointment.status)) {
      return res.status(400).json({
        message: "This appointment cannot be cancelled."
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json({
      message: "Appointment cancelled successfully by admin.",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update appointment.",
      error: error.message
    });
  }
};

// Get All Patients (Admin)
const getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: "patient" })
      .select("name email createdAt")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: patients.length,
      patients
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch patients.",
      error: error.message
    });
  }
};

module.exports = {
  getDashboardStats,
  getAllAppointments,
  updateAppointmentByAdmin,
  getAllPatients
};
