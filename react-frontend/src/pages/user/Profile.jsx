// src/pages/user/Profile.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

const Profile = () => {
  const [user, setUser] = useState({
    name: "Loading...",
    email: "Loading...",
    role: "Loading...",
    location: "Loading...",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");
    const role = localStorage.getItem("role");

    if (!token || !name || !email || !role) {
      localStorage.clear();
      navigate("/login", { replace: true });
      return;
    }

    // Simulasi data tambahan
    setUser({
      name,
      email,
      role: role === "admin" ? "Admin Perpustakaan" : "Anggota Perpustakaan",
      location: "Jakarta, Indonesia",
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* Body Profil - Langsung muncul tanpa header */}
      <div className="p-6 pt-32 max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* Nama & Role */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">{user.name}</h1>
            <p className="text-gray-600 mt-1">{user.role}</p>
            <p className="text-gray-500 mt-1">{user.location}</p>
          </div>

          {/* Button Edit & Settings */}
          <div className="flex space-x-4 mb-8">
            <button
              onClick={() => alert("Fitur edit profil belum tersedia")}
              className="px-6 py-2 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-900 transition"
            >
              Edit Profile
            </button>
            <button
              onClick={() => alert("Fitur settings belum tersedia")}
              className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
            >
              Settings
            </button>
          </div>

          {/* Skills */}
          <div className="mb-8">
            <h3 className="text-sm font-bold text-gray-500 uppercase mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {["Peminjaman Buku", "Pengembalian", "Manajemen Buku", "Literasi"].map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-pink-100 text-pink-800 text-xs font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Ready for Work */}
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
              <h4 className="font-semibold text-blue-800">Siap Pinjam Buku</h4>
              <p className="text-sm text-blue-600 mt-2">
                Tampilkan kepada perpustakaan bahwa kamu siap meminjam buku.
              </p>
              <button className="mt-3 text-blue-700 text-sm font-medium underline">→</button>
            </div>

            {/* Share Posts */}
            <div className="bg-green-50 p-4 rounded-xl border border-green-200">
              <h4 className="font-semibold text-green-800">Bagikan Ulasan</h4>
              <p className="text-sm text-green-600 mt-2">
                Bagikan ulasan buku favoritmu untuk membantu anggota lain.
              </p>
              <button className="mt-3 text-green-700 text-sm font-medium underline">→</button>
            </div>

            {/* Update */}
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
              <h4 className="font-semibold text-yellow-800">Perbarui Profil</h4>
              <p className="text-sm text-yellow-600 mt-2">
                Jaga profil kamu tetap terbaru agar perpustakaan mengenalmu lebih baik.
              </p>
              <button className="mt-3 text-yellow-700 text-sm font-medium underline">→</button>
            </div>
          </div>

          {/* Logout Button */}
          <div className="pt-6 border-t border-gray-200 text-center">
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-red-600 text-white font-bold tracking-wide uppercase rounded-lg hover:bg-red-700 transition"
            >
              LOGOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;