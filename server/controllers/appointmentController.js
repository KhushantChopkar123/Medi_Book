

const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Book Appointment
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime } = req.body;

    if (!doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        message: "Please provide doctor, date and time."
      });
    }

    const doctor = await Doctor.findOne({
      _id: doctorId,
      isActive: true
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found or unavailable."
      });
    }

    const selectedDate = new Date(appointmentDate);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate <= new Date()
    ) {
      return res.status(400).json({
        message: "Please select a valid future date."
      });
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(appointmentTime)) {
      return res.status(400).json({
        message: "Please select a valid appointment time."
      });
    }

    const selectedDay = selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
      timeZone: "UTC"
    });

    if (!doctor.availableDays.includes(selectedDay)) {
      return res.status(400).json({
        message: "Doctor is not available on this day."
      });
    }

    const existingAppointment = await Appointment.findOne({
      doctorId,
      appointmentDate: selectedDate,
      appointmentTime,
      status: { $ne: "cancelled" }
    });

    if (existingAppointment) {
      return res.status(409).json({
        message: "This time slot is already booked."
      });
    }

    const appointment = await Appointment.create({
      patientId: req.user._id,
      doctorId,
      appointmentDate: selectedDate,
      appointmentTime,
      status: "pending"
    });

    res.status(201).json({
      message: "Appointment booked successfully!",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to book appointment.",
      error: error.message
    });
  }
};

// Get Patient Appointments
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user._id
    })
      .populate({
        path: "doctorId",
        populate: {
          path: "userId",
          select: "name email"
        }
      })
      .sort({ appointmentDate: -1 });

    res.status(200).json({
      count: appointments.length,
      appointments
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch appointments.",
      error: error.message
    });
  }
};

// Cancel Patient Appointment
const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user._id
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found."
      });
    }

    if (!["pending", "confirmed"].includes(appointment.status)) {
      return res.status(400).json({
        message: "This appointment cannot be cancelled."
      });
    }

    if (appointment.appointmentDate <= new Date()) {
      return res.status(400).json({
        message: "Past or ongoing appointments cannot be cancelled."
      });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json({
      message: "Appointment cancelled successfully.",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to cancel appointment.",
      error: error.message
    });
  }
};

// Get Doctor Appointments
const getDoctorAppointments = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user._id
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found."
      });
    }

    const appointments = await Appointment.find({
      doctorId: doctor._id
    })
      .populate("patientId", "name email")
      .sort({ appointmentDate: 1 });

    res.status(200).json({
      count: appointments.length,
      appointments
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch doctor appointments.",
      error: error.message
    });
  }
};

// Update Appointment Status
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["confirmed", "completed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status."
      });
    }

    const doctor = await Doctor.findOne({
      userId: req.user._id
    });

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor profile not found."
      });
    }

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      doctorId: doctor._id
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found."
      });
    }

    if (
      appointment.status === "pending" &&
      status !== "confirmed"
    ) {
      return res.status(400).json({
        message: "Please confirm the appointment first."
      });
    }

    if (
      appointment.status !== "confirmed" ||
      status !== "completed"
    ) {
      if (
        appointment.status !== "pending" ||
        status !== "confirmed"
      ) {
        return res.status(400).json({
          message: "Invalid status transition."
        });
      }
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      message: "Appointment status updated successfully.",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update appointment status.",
      error: error.message
    });
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  cancelAppointment,
  getDoctorAppointments,
  updateAppointmentStatus
};
