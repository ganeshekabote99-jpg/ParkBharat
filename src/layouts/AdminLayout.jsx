import React from "react";
import { Link, Outlet } from "react-router-dom";
import { LayoutDashboard, Car, CalendarDays, Home } from "lucide-react";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>ParkBharat</h2>
        <p>ADMIN PANEL</p>

        <Link to="/admin"><LayoutDashboard /> Dashboard</Link>
        <Link to="/admin"><Car /> Parking Locations</Link>
        <Link to="/admin"><CalendarDays /> Reservations</Link>
        <Link to="/"><Home /> Back to Website</Link>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}