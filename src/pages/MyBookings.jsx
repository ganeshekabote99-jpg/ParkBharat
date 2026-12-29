
import React from "react";
import { useBookings } from "../hooks/useBookings";
import { useNavigate } from "react-router-dom";

export default function MyBookings() {
  const { bookings, cancelBooking } = useBookings();
  const navigate = useNavigate();

  return (
    <main className="page-container">
      <h1>My Bookings</h1>
      <p>View your parking reservations and payment details.</p>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <h2>No bookings yet</h2>
          <p>Your parking reservations will appear here.</p>

          <button onClick={() => navigate("/")}>
            Find Parking
          </button>
        </div>
      ) : (
        <div className="booking-list">

          {bookings.map((booking, index) => (
            <article
              className="booking-card"
              key={booking.id || index}
            >
              <h2>{booking.parkingName || "Parking Reservation"}</h2>

              <p>
                <strong>Booking ID:</strong> {booking.id || "N/A"}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {booking.parkingAddress || "Not specified"}
              </p>

              <p>
                <strong>Date:</strong> {booking.date || "Not specified"}
              </p>

              <p>
                <strong>Entry Time:</strong>{" "}
                {booking.time || "Not specified"}
              </p>

              <p>
                <strong>Duration:</strong>{" "}
                {booking.duration || 1} hour(s)
              </p>

              <p>
                <strong>Vehicle:</strong>{" "}
                {booking.vehicle || "Car"}
              </p>

              <hr />

              <h3>Payment Details</h3>

              <p>
                <strong>Amount:</strong> ₹
                {Number(booking.amount || booking.total || 0).toFixed(2)}
              </p>

              <p>
                <strong>Payment Method:</strong>{" "}
                {booking.paymentMethod || "Not available"}
              </p>

              <p>
                <strong>Payment ID:</strong>{" "}
                {booking.paymentId || booking.transactionId || "Not generated"}
              </p>

              <p>
                <strong>Payment Status:</strong>{" "}
                <span
                  style={{
                    color:
                      booking.paymentStatus === "Successful" ||
                      booking.paymentStatus === "Paid"
                        ? "green"
                        : "red",
                    fontWeight: "bold"
                  }}
                >
                  {booking.paymentStatus || "Unpaid"}
                </span>
              </p>

              <p>
                <strong>Booking Status:</strong>{" "}
                {booking.status || "Pending"}
              </p>

              {booking.status !== "Payment Failed" &&
                booking.status?.toLowerCase() !== "cancelled" && (
                  <button
                    className="secondary-button"
                    onClick={() => cancelBooking(booking.id)}
                  >
                    Cancel Booking
                  </button>
                )}
            </article>
          ))}

        </div>
      )}
    </main>
  );
}
