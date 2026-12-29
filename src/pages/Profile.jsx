import React from "react";
import { useAuth } from "../hooks/useAuth";
import { logoutUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      alert(error.message || "Could not log out.");
    }
  }

  if (!user) {
    return (
      <main className="page-container">
        <h2>Please login to view your profile.</h2>
        <button onClick={() => navigate("/login")}>Login</button>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="details-card">
        <h1>My Profile</h1>

        <div className="profile-avatar">
          {(user.displayName || user.email || "U").charAt(0).toUpperCase()}
        </div>

        <h2>{user.displayName || "ParkBharat User"}</h2>
        <p>Email: {user.email}</p>
        <p>Account ID: {user.uid}</p>

        <button onClick={() => navigate("/my-bookings")}>
          View My Bookings
        </button>

        <button className="secondary-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </main>
  );
}