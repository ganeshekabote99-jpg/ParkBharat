
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from "firebase/auth";

import { auth, firebaseConfigured } from "./firebase";

function requireFirebase() {
  if (!firebaseConfigured || !auth) {
    throw new Error(
      "Firebase is not configured. Check frontend/.env"
    );
  }
}

export async function registerUser(name, email, password) {
  requireFirebase();

  const result = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );

  await updateProfile(result.user, {
    displayName: name.trim()
  });

  return result.user;
}

export async function loginUser(email, password) {
  requireFirebase();

  const result = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );

  return result.user;
}

export async function logoutUser() {
  requireFirebase();
  await signOut(auth);
}
