
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ParkingCircle,
  Menu,
  X,
  UserCircle,
  LogIn,
  ArrowRight
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  function goToParking() {
    setOpen(false);

    if (window.location.pathname !== "/") {
      navigate("/#parking-list");
      return;
    }

    document.getElementById("parking-list")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  return (
    <header className="navbar">
      <Link
        to="/"
        className="brand"
        onClick={() => setOpen(false)}
      >
        <ParkingCircle size={32} strokeWidth={2.4} />
        <span>
          Park<span>Bharat</span>
        </span>
      </Link>

      <button
        type="button"
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation menu"
      >
        {open ? <X size={25} /> : <Menu size={25} />}
      </button>

      <nav className={open ? "nav-links show" : "nav-links"}>
        <NavLink
          to="/"
          end
          onClick={() => setOpen(false)}
        >
          Home
        </NavLink>

        <button
          type="button"
          className="nav-link-button"
          onClick={goToParking}
        >
          Find Parking
        </button>

        <NavLink
          to="/my-bookings"
          onClick={() => setOpen(false)}
        >
          My Bookings
        </NavLink>

        {user && (
          <NavLink
            to="/profile"
            onClick={() => setOpen(false)}
          >
            Profile
          </NavLink>
        )}
      </nav>

      <div className="nav-actions">
        {user ? (
          <Link
            to="/profile"
            className="login-button"
            onClick={() => setOpen(false)}
          >
            <UserCircle size={19} />
            My Account
          </Link>
        ) : (
          <Link
            to="/login"
            className="login-button"
            onClick={() => setOpen(false)}
          >
            <LogIn size={18} />
            Login
          </Link>
        )}

        {!user && (
          <Link
            to="/register"
            className="primary-button"
            onClick={() => setOpen(false)}
          >
            Get Started <ArrowRight size={17} />
          </Link>
        )}
      </div>
    </header>
  );
}
