// src/layouts/AdminLayout.jsx
import React from "react";
import AdminNavbar from "../components/AdminNavbar";

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />
      <main className="pt-4">{children}</main>
    </div>
  );
};

export default AdminLayout;