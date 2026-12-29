import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  query,
  where
} from "firebase/firestore";

import { db, firebaseConfigured } from "./firebase";

export async function getParkingLocations() {
  if (!firebaseConfigured) return [];

  const snapshot = await getDocs(collection(db, "parkingLocations"));

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}

export async function addParkingLocation(parking) {
  if (!firebaseConfigured) {
    throw new Error("Firebase is not configured.");
  }

  return addDoc(collection(db, "parkingLocations"), parking);
}

export async function updateParkingLocation(id, changes) {
  if (!firebaseConfigured) {
    throw new Error("Firebase is not configured.");
  }

  return updateDoc(doc(db, "parkingLocations", id), changes);
}

export async function searchParkingByCity(city) {
  if (!firebaseConfigured) return [];

  const q = query(
    collection(db, "parkingLocations"),
    where("city", "==", city)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));
}