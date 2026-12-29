import React from "react";
import { Link } from "react-router-dom";
import { ParkingCircle, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <ParkingCircle />
            Park<span>Bharat</span>
          </Link>
          <p>Find your space. Save your time. Park smarter.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/#parking">Find Parking</Link>
          <Link to="/bookings">My Bookings</Link>
        </div>

        <div>
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/profile">My Profile</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <p><Mail size={15} /> support@parkbharat.example</p>
          <p><MapPin size={15} /> India</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} ParkBharat. Expo demonstration project.
      </div>
    </footer>
  );
}