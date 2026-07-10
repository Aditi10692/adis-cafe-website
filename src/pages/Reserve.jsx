import React, { useState } from "react";
import "../styles/reserve.css";

function Reserve() {
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`
☕ Reservation Confirmed!

Name: ${formData.name}
Phone: ${formData.phone}
Guests: ${formData.guests}
Date: ${formData.date}
Time: ${formData.time}

Thank you for choosing Adi's Cafe ❤️
    `);

    setFormData({
      name: "",
      phone: "",
      guests: "",
      date: "",
      time: "",
    });
  };

  return (
    <div className="reserve-page">
      <div className="reserve-card">

        <h1>Reserve a Table</h1>

        <p>
          Book your perfect coffee date,
          family gathering, or work meeting.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="guests"
            placeholder="Number of Guests"
            value={formData.guests}
            onChange={handleChange}
            min="1"
            max="10"
            required
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            required
          />

          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            min="09:00"
            max="22:00"
            required
          />

          <button type="submit">
            Confirm Reservation
          </button>

        </form>

      </div>
    </div>
  );
}

export default Reserve;