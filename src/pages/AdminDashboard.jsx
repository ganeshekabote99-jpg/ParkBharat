import React from "react";
import { useBookings } from "../hooks/useBookings";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const { bookings } = useBookings();
  const { user } = useAuth();
  const navigate = useNavigate();

  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;

  if (!user || !adminEmail || user.email !== adminEmail) {
    return (
      <main className="page-container">
        <h1>Access Denied</h1>
        <p>This page is for the configured demo admin account.</p>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </main>
    );
  }

  const confirmed = bookings.filter(
    (booking) => booking.status === "Confirmed"
  );

  const revenue = confirmed.reduce(
    (sum, booking) => sum + Number(booking.amount || 0),
    0
  );

  return (
    <main className="page-container">
      <h1>Admin Dashboard</h1>
      <p>ParkBharat booking overview</p>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <h2>{bookings.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Confirmed Bookings</h3>
          <h2>{confirmed.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Demo Revenue</h3>
          <h2>₹{revenue.toFixed(2)}</h2>
        </div>
      </div>

      <h2>Recent Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings available in this session.</p>
      ) : (
        <div className="booking-list">
          {bookings.map((booking, index) => (
            <article className="booking-card" key={booking.id || index}>
              <h3>{booking.parkingName || "Parking Reservation"}</h3>
              <p>Date: {booking.date || "Not specified"}</p>
              <p>Amount: ₹{booking.amount || 0}</p>
              <p>Status: {booking.status || "Pending"}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}