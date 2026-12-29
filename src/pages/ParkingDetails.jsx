
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ParkingDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const parking = state?.parking;

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [hours, setHours] = useState(2);

  if (!parking) {
    return (
      <main className="page-container">
        <h2>Parking location not selected</h2>
        <button onClick={() => navigate("/")}>
          Find Parking
        </button>
      </main>
    );
  }

  const available = Number(parking.available ?? 0);
  const totalSlots = Number(parking.total ?? 0);
  const occupied = Math.max(0, totalSlots - available);

  const parkingCharge =
    Number(parking.price || 0) * Number(hours || 1);

  const gst = parkingCharge * 0.18;
  const total = parkingCharge + gst;

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  function continueBooking() {
    if (!date) {
      alert("Please select your parking date.");
      return;
    }

    const booking = {
      ...parking,
      parkingName: parking.name,
      parkingAddress: parking.address || parking.location || parking.city,
      date,
      time: startTime,
      duration: Number(hours),
      parkingCharge,
      gst,
      total,
      status: "Pending",
      paymentStatus: "Unpaid"
    };

    navigate("/payment", {
      state: { booking }
    });
  }

  return (
    <main className="page-container parking-details-page">

      <button
        className="secondary-button"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="details-card">

        <h1>{parking.name}</h1>

        <p>
          📍 {parking.address || parking.location || parking.city}
        </p>

        <h2>₹{parking.price} / hour</h2>

        {/* 3D PARKING VISUAL */}
        <section className="parking-3d-section">

          <h2>3D Parking View</h2>

          <p>
            Visual overview of this parking location.
          </p>

          <div className="parking-3d-container">

            <img
              src="/parking-3d.png"
              alt="3D view of a parking area"
              className="parking-3d-image"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            <div className="parking-3d-fallback">
              <span>🚗</span>
              <h3>3D Parking Area</h3>
              <p>Add your parking-3d.png image to the public folder.</p>
            </div>

          </div>

          <div className="parking-legend">
            <span>
              <i className="slot-dot available-dot"></i>
              Available
            </span>

            <span>
              <i className="slot-dot occupied-dot"></i>
              Occupied
            </span>

            <span>
              <i className="slot-dot selected-dot"></i>
              Selected
            </span>
          </div>

          <div className="parking-availability">

            <div className="availability-box">
              <h3>{totalSlots}</h3>
              <p>Total Slots</p>
            </div>

            <div className="availability-box available-box">
              <h3>{available}</h3>
              <p>Available</p>
            </div>

            <div className="availability-box occupied-box">
              <h3>{occupied}</h3>
              <p>Occupied</p>
            </div>

          </div>

        </section>

        <hr />

        {/* BOOKING FORM */}
        <section className="parking-booking-section">

          <h2>Book Your Parking</h2>

          <label>Parking Date</label>
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />

          <label>Start Time</label>
          <input
            type="time"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
          />

          <label>Parking Duration (hours)</label>
          <input
            type="number"
            min="1"
            max="24"
            value={hours}
            onChange={(event) => {
              const value = Number(event.target.value);
              setHours(Math.min(24, Math.max(1, value || 1)));
            }}
          />

          <div className="booking-price-summary">
            <p>Parking Charge: ₹{parkingCharge.toFixed(2)}</p>
            <p>GST (18%): ₹{gst.toFixed(2)}</p>
            <h3>Estimated Total: ₹{total.toFixed(2)}</h3>
          </div>

          <button
            onClick={continueBooking}
            disabled={available <= 0}
          >
            {available > 0
              ? "Continue to Booking"
              : "No Slots Available"}
          </button>

        </section>

      </div>
    </main>
  );
}
