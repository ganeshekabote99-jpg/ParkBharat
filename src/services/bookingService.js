import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp
} from "firebase/firestore";

import { db, firebaseConfigured } from "./firebase";

export async function createBooking(booking) {
  if (!firebaseConfigured) {
    throw new Error("Firebase is not configured.");
  }

  if (!booking.userId || !booking.parkingId || !booking.slotId) {
    throw new Error("Missing booking information.");
  }

  const reference = await addDoc(collection(db, "bookings"), {
    ...booking,
    status: "pending",
    paymentStatus: "unpaid",
    createdAt: serverTimestamp()
  });

  return reference.id;
}

export async function getUserBookings(userId) {
  if (!firebaseConfigured) return [];

  const q = query(
    collection(db, "bookings"),
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}