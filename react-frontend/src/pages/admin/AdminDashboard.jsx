// src/pages/admin/AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalUsers: 0,
    totalBorrowed: 0,
    totalReturned: 0,
    totalAvailable: 0,
  });
  const [recentBorrowings, setRecentBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("TOKEN TIDAK DITEMUKAN.");
      setLoading(false);
      return;
    }

    try {
      // Ambil data buku + statistik
      const booksRes = await axios.get("http://127.0.0.1:8000/api/admin/books", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });

      // Ambil data user
      const usersRes = await axios.get("http://127.0.0.1:8000/api/users", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });

      // Ambil data peminjaman
      const borrowingsRes = await axios.get("http://127.0.0.1:8000/api/borrowings", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });

      const statsFromBooks = booksRes.data.stats || {};
      const borrowings = Array.isArray(borrowingsRes.data) ? borrowingsRes.data : [];
      const sortedBorrowings = borrowings
        .sort((a, b) => new Date(b.borrowed_at) - new Date(a.borrowed_at))
        .slice(0, 5);

      let totalUsers = 0;
      if (Array.isArray(usersRes.data)) {
        totalUsers = usersRes.data.length;
      } else if (usersRes.data && typeof usersRes.data === "object") {
        totalUsers = usersRes.data.total || usersRes.data.data?.length || 0;
      }

      setStats({
        totalBooks: statsFromBooks.totalBooks || 0,
        totalUsers: totalUsers,
        totalBorrowed: statsFromBooks.totalBorrowed || 0,
        totalReturned: statsFromBooks.totalReturned || 0,
        totalAvailable: statsFromBooks.totalAvailable || 0,
      });

      setRecentBorrowings(sortedBorrowings);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      setError("GAGAL MEMUAT DATA DASHBOARD.");
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "–";
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <>
        <AdminNavbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-lg tracking-wide">MEMUAT DASHBOARD...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <AdminNavbar />
        <div className="pt-24 text-center font-sans text-red-600">
          <p className="text-lg font-bold">{error}</p>
          <button
            onClick={fetchData}
            className="mt-4 px-4 py-2 bg-[#5c4033] text-white font-bold text-sm"
          >
            COBA LAGI
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <AdminNavbar />
      <div className="p-6 space-y-10 pt-24 font-sans max-w-7xl mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-[#5c4033]">DASHBOARD ADMIN</h1>
          <p className="text-gray-700 tracking-wide mt-1">
            PANTAU AKTIVITAS PERPUSTAKAAN SECARA REAL-TIME
          </p>
        </div>

        {/* Statistik — Brutalist Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "TOTAL BUKU", value: stats.totalBooks },
            { label: "TOTAL USER", value: stats.totalUsers },
            { label: "DIPINJAM", value: stats.totalBorrowed },
            { label: "DIKEMBALIKAN", value: stats.totalReturned },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white"
            >
              <p className="text-xs font-bold tracking-widest text-gray-600">{item.label}</p>
              <p className="text-3xl font-bold mt-2 tracking-tight">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Tabel Aktivitas Terbaru */}
        <div className="border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold tracking-wide uppercase">PEMINJAMAN TERBARU</h2>
            <Link
              to="/admin/borrowing"
              className="text-[#5c4033] font-bold text-sm underline decoration-2 hover:decoration-black transition-all"
            >
              LIHAT SEMUA
            </Link>
          </div>

          {recentBorrowings.length === 0 ? (
            <p className="text-gray-600 font-medium tracking-wide">BELUM ADA AKTIVITAS PEMINJAMAN.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead className="border-b-2 border-black">
                  <tr>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">USER</th>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">BUKU</th>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">TANGGAL</th>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBorrowings.map((borrow) => (
                    <tr key={borrow.id} className="border-b border-gray-300">
                      <td className="px-4 py-3 font-medium">{borrow.user?.name || "–"}</td>
                      <td className="px-4 py-3">{borrow.book?.title || "–"}</td>
                      <td className="px-4 py-3">{formatDate(borrow.borrowed_at)}</td>
                      <td className="px-4 py-3">
                        {borrow.status === "returned" ? (
                          <span className="px-3 py-1 bg-green-900 text-white font-bold text-xs tracking-wide uppercase">
                            DIKEMBALIKAN
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-yellow-900 text-white font-bold text-xs tracking-wide uppercase">
                            DIPINJAM
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Tombol Refresh */}
        <div className="text-center">
          <button
            onClick={fetchData}
            className="px-5 py-2 bg-[#5c4033] text-white font-bold tracking-wide uppercase border-2 border-[#5c4033] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-white hover:text-[#5c4033] transition-all"
          >
            REFRESH DATA
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;