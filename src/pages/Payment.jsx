
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useBookings } from "../hooks/useBookings";
import { createDemoPayment } from "../services/paymentService";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { user } = useAuth();
  const { addBooking } = useBookings();

  const booking = state?.booking || state;

  const [method, setMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  if (!booking?.parkingName) {
    return (
      <main className="page-container">
        <h2>No booking details found.</h2>
        <button onClick={() => navigate("/")}>Go Home</button>
      </main>
    );
  }

  const amount = Number(booking.parkingCharge || 0);
  const gst = Number(booking.gst || amount * 0.18);
  const total = Number(booking.total || amount + gst);

  async function handlePayment() {
    if (loading) return;

    if (!user) {
      navigate("/login", { state: { booking } });
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const payment = await createDemoPayment(total, method);

      const paymentSuccessful = payment.status === "Successful";

      const updatedBooking = {
        ...booking,

        id: booking.id || "PB" + Date.now(),
        userId: user.uid,

        amount: total,
        paymentMethod: method,

        paymentId: payment.transactionId,
        transactionId: payment.transactionId,

        paymentStatus: payment.status,
        status: paymentSuccessful ? "Confirmed" : "Payment Failed",

        paymentDate: new Date().toISOString()
      };

      // Save successful and failed payment attempts
      addBooking(updatedBooking);

      setResult({
        ...payment,
        booking: updatedBooking
      });

    } catch (error) {
      console.error("Payment error:", error);

      setResult({
        status: "Failed",
        message: error.message || "Payment processing failed."
      });

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-container">
      <div className="details-card">

        <h1>Booking Payment</h1>

        <h3>{booking.parkingName}</h3>

        <p>Date: {booking.date || "Not specified"}</p>
        <p>Entry Time: {booking.time || "Not specified"}</p>
        <p>Duration: {booking.duration || 1} hour(s)</p>
        <p>Vehicle: {booking.vehicle || "Car"}</p>

        <hr />

        <p>Parking Charge: ₹{amount.toFixed(2)}</p>
        <p>GST (18%): ₹{gst.toFixed(2)}</p>

        <h2>Total: ₹{total.toFixed(2)}</h2>

        {!result && (
          <>
            <label>Payment Method</label>

            <select
              value={method}
              onChange={event => setMethod(event.target.value)}
              disabled={loading}
            >
              <option value="UPI">UPI</option>
              <option value="Card">Debit / Credit Card</option>
              <option value="Net Banking">Net Banking</option>
            </select>

            <p className="warning-message">
              Demo only: No real money will be transferred.
            </p>

            <button onClick={handlePayment} disabled={loading}>
              {loading ? "Processing Payment..." : "Pay with Demo Mode"}
            </button>
          </>
        )}

        {loading && <p>Please wait while payment is processing...</p>}

        {result && (
          <div className="payment-result">

            <h2>
              {result.status === "Successful"
                ? "Payment Successful!"
                : "Payment Failed!"}
            </h2>

            <p>{result.message}</p>

            {result.transactionId && (
              <p>
                Payment ID: <strong>{result.transactionId}</strong>
              </p>
            )}

            {result.status === "Successful" ? (
              <button onClick={() => navigate("/my-bookings")}>
                View My Bookings
              </button>
            ) : (
              <>
                <button onClick={handlePayment}>
                  Try Again
                </button>

                <button
                  className="secondary-button"
                  onClick={() => navigate("/my-bookings")}
                >
                  View My Bookings
                </button>
              </>
            )}

          </div>
        )}

        {!result && (
          <button
            className="secondary-button"
            onClick={() => navigate("/")}
            disabled={loading}
          >
            Cancel
          </button>
        )}

      </div>
    </main>
  );
}
