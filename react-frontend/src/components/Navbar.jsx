// src/components/Navbar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo1.png";

const Navbar = () => {
  const location = useLocation();

  // Sembunyikan navbar di halaman login & register
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";
  if (isAuthPage) return null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  const isLoggedIn = !!localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  const userLinks = [
    { name: "DASHBOARD", path: "/user/dashboard" },
    { name: "PINJAM BUKU", path: "/user/borrow" },
    { name: "KEMBALIKAN", path: "/user/return" },
    { name: "PROFIL", path: "/user/profile" },
  ];

  const adminLinks = [
    { name: "DASHBOARD", path: "/admin/dashboard" },
    { name: "KELOLA BUKU", path: "/admin/books" },
    { name: "PEMINJAMAN", path: "/admin/borrowing" },
    { name: "PROFIL", path: "/user/profile" },
  ];

  const navLinks = userRole === "admin" ? adminLinks : userLinks;
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] px-6 py-4 font-sans" // agar tidak menutupi konten (karena fixed belum dipakai)
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link to={userRole === "admin" ? "/admin/dashboard" : "/user/dashboard"}>
            <div className="w-16 h-16">
              <img
                src={logo}
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </Link>
        </div>

        {/* Navigasi */}
        <div className="flex items-center space-x-8">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="text-[#5c4033] font-bold tracking-wide uppercase text-sm underline decoration-2 decoration-transparent hover:decoration-[#5c4033] transition-all"
            >
              {item.name}
            </Link>
          ))}

          {/* Tombol Logout */}
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="text-[#5c4033] font-bold tracking-wide uppercase text-sm underline decoration-2 decoration-transparent hover:decoration-red-700 transition-all"
            >
              LOGOUT
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;