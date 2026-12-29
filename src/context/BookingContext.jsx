
import React, { createContext, useEffect, useState } from "react";

export const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    try {
      const savedBookings = localStorage.getItem("parkbharat_bookings");
      return savedBookings ? JSON.parse(savedBookings) : [];
    } catch (error) {
      console.error("Error loading bookings:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "parkbharat_bookings",
      JSON.stringify(bookings)
    );
  }, [bookings]);

  function addBooking(booking) {
    const newBooking = {
      ...booking,
      id: booking.id || "PB" + Date.now()
    };

    setBookings(previous => [newBooking, ...previous]);
    return newBooking;
  }

  function cancelBooking(id) {
    setBookings(previous =>
      previous.map(booking =>
        booking.id === id
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );
  }

  return (
    <BookingContext.Provider
      value={{ bookings, addBooking, cancelBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}
