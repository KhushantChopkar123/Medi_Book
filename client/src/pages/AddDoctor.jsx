
import { useState } from "react";
import "./AddDoctor.css";

const AddDoctor = () => {
    const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialization: "",
    experience: "",
    fees: "",
    availableDays: []
  });

  const days = [
    "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday", "Sunday"
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDayChange = (day) => {
    setFormData((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day]
    }));
  };

 
const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.availableDays.length === 0) {
    setMessage("Please select at least one available day.");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    const response = await fetch("https://medi-book-x63y.onrender.com/api/doctors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        ...formData,
        experience: Number(formData.experience),
        fees: Number(formData.fees)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create doctor.");
    }

    setMessage("Doctor account created successfully!");

    setFormData({
      name: "",
      email: "",
      password: "",
      specialization: "",
      experience: "",
      fees: "",
      availableDays: []
    });

  } catch (error) {
    setMessage(error.message);
  }
};


  return (
    <div className="add-doctor-page">
      <h1>Add New Doctor</h1>
      <p>Create a doctor account for MediBook.</p>

      <form className="add-doctor-form" onSubmit={handleSubmit}>
        <label>Doctor Name</label>
        <input name="name" value={formData.name}
          onChange={handleChange} required />

        <label>Email Address</label>
        <input type="email" name="email" value={formData.email}
          onChange={handleChange} required />

        <label>Password</label>
        <input type="password" name="password" value={formData.password}
          onChange={handleChange} required minLength="6" />

        <label>Specialization</label>
        <input name="specialization" value={formData.specialization}
          onChange={handleChange} required />

        <label>Experience (Years)</label>
        <input type="number" name="experience" min="0"
          value={formData.experience} onChange={handleChange} required />

        <label>Consultation Fees (₹)</label>
        <input type="number" name="fees" min="0"
          value={formData.fees} onChange={handleChange} required />

        <label>Available Days</label>
        <div className="days-list">
          {days.map((day) => (
            <label key={day} className="day-option">
              <input
                type="checkbox"
                checked={formData.availableDays.includes(day)}
                onChange={() => handleDayChange(day)}
              />
              {day}
            </label>
          ))}
        </div>
        {message && (
  <p className="add-doctor-message">{message}</p>
)}

        <button type="submit">Add Doctor</button>
      </form>
    </div>
  );
};

export default AddDoctor;
