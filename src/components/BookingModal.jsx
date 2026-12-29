
import React, { useState } from "react";
import {
  X,
  CalendarDays,
  Clock,
  Car
} from "lucide-react";

export default function BookingModal({
  parking,
  onClose,
  onConfirm
}) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [duration, setDuration] = useState("1");
  const [vehicle, setVehicle] = useState("Car");

  if (!parking) return null;

  const price = Number(parking.price) || 0;
  const hours = Number(duration);
  const parkingCharge = price * hours;
  const gst = parkingCharge * 0.18;
  const total = parkingCharge + gst;

  function handleSubmit(e) {
    e.preventDefault();

    if (!date || !time || hours <= 0) {
      alert("Please enter all booking details.");
      return;
    }

    if (typeof onConfirm !== "function") {
      alert("Booking function is unavailable.");
      return;
    }

    onConfirm({
      parkingId: parking.id,
      parkingName: parking.name,
      date,
      time,
      duration: hours,
      vehicle,
      parkingCharge,
      gst,
      total
    });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="booking-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>Reserve Your Parking</h2>
            <p>{parking.name}</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close booking"
          >
            <X size={22} />
          </button>
        </div>

        <div className="selected-location">
          <Car size={18} />
          <span>{parking.address}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            <CalendarDays size={17} />
            Select Date
          </label>

          <input
            type="date"
            value={date}
            min={new Date().toLocaleDateString("en-CA")}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>
            <Clock size={17} />
            Entry Time
          </label>

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />

          <label>Parking Duration</label>

          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          >
            <option value="1">1 Hour</option>
            <option value="2">2 Hours</option>
            <option value="3">3 Hours</option>
            <option value="4">4 Hours</option>
            <option value="5">5 Hours</option>
            <option value="6">6 Hours</option>
            <option value="12">12 Hours</option>
            <option value="24">24 Hours</option>
          </select>

          <label>
            <Car size={17} />
            Vehicle Type
          </label>

          <select
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
          >
            <option value="Car">Car</option>
            <option value="Bike">Bike</option>
            <option value="SUV">SUV</option>
          </select>

          <div className="bill">
            <p>Hourly rate: ₹{price.toFixed(2)}</p>
            <p>Parking charge: ₹{parkingCharge.toFixed(2)}</p>
            <p>GST (18%): ₹{gst.toFixed(2)}</p>

            <div className="bill-total">
              <strong>Total Amount</strong>
              <strong>₹{total.toFixed(2)}</strong>
            </div>
          </div>

          <button type="submit" className="confirm-button">
            Continue to Payment
          </button>

          <p className="demo-notice">
            Please review your booking details before continuing.
          </p>
        </form>
      </div>
    </div>
  );
}
