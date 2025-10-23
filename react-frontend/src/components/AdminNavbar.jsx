// src/components/AdminNavbar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo1.png";

const AdminNavbar = () => {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  // Hanya 3 menu: Dashboard, Daftar Buku, Peminjaman
  const menus = [
    { name: "Dashboard", path: "/admin/dashboard", icon: "🏠" },
    { name: "Daftar Buku", path: "/admin/books", icon: "📚" },
    { name: "Peminjaman", path: "/admin/borrowing", icon: "⏱️" },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-22 h-22">
            <img src={logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="Cari buku..."
              className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Logout
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex space-x-8">
          {menus.map((menu) => (
            <Link
              key={menu.name}
              to={menu.path}
              className={`flex items-center space-x-2 font-medium transition ${
                location.pathname === menu.path
                  ? "text-indigo-600 border-b-2 border-indigo-600 pb-1"
                  : "text-gray-700 hover:text-indigo-600"
              }`}
            >
              <span>{menu.icon}</span>
              <span>{menu.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;