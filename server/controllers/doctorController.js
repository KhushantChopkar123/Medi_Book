
const User = require("../models/User");
const Doctor = require("../models/Doctor");

// Create Doctor
const createDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      specialization,
      experience,
      fees,
      availableDays
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !specialization ||
      experience === undefined ||
      fees === undefined ||
      !Array.isArray(availableDays) ||
      availableDays.length === 0
    ) {
      return res.status(400).json({
        message: "Please fill all required fields."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters."
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email is already registered."
      });
    }

    const doctorUser = await User.create({
      name,
      email,
      password,
      role: "doctor"
    });

    const doctorProfile = await Doctor.create({
      userId: doctorUser._id,
      specialization,
      experience,
      fees,
      availableDays
    });

    res.status(201).json({
      message: "Doctor account created successfully.",
      doctor: {
        id: doctorProfile._id,
        name: doctorUser.name,
        email: doctorUser.email,
        specialization: doctorProfile.specialization,
        experience: doctorProfile.experience,
        fees: doctorProfile.fees,
        availableDays: doctorProfile.availableDays
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create doctor account.",
      error: error.message
    });
  }
};

// Get All Active Doctors
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ isActive: true })
      .populate("userId", "name")
      .sort({ createdAt: -1 });

    const doctorList = doctors.map((doctor) => ({
      id: doctor._id,
      name: doctor.userId.name,
      specialization: doctor.specialization,
      experience: doctor.experience,
      fees: doctor.fees,
      availableDays: doctor.availableDays
    }));

    res.status(200).json({
      count: doctorList.length,
      doctors: doctorList
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch doctors.",
      error: error.message
    });
  }
};

// Deactivate Doctor
const deactivateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found."
      });
    }

    if (!doctor.isActive) {
      return res.status(400).json({
        message: "Doctor is already deactivated."
      });
    }

    doctor.isActive = false;
    await doctor.save();

    res.status(200).json({
      message: "Doctor deactivated successfully."
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to deactivate doctor.",
      error: error.message
    });
  }
};

// Export Functions
module.exports = {
  createDoctor,
  getAllDoctors,
  deactivateDoctor
};
