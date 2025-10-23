// src/pages/admin/Borrowing.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ← untuk redirect jika token tidak ada
import AdminNavbar from "../../components/AdminNavbar";

const BorrowingPage = () => {
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchBorrowings();
  }, []);

  const fetchBorrowings = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Sesi Anda telah berakhir. Silakan login ulang.");
      navigate("/login"); // ganti sesuai rute login Anda
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get("http://127.0.0.1:8000/api/borrowings", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      console.log("📦 DATA PEMINJAMAN:", res.data);
      const sorted = (res.data || []).sort((a, b) => new Date(b.borrowed_at) - new Date(a.borrowed_at));
      setBorrowings(sorted);
      setLoading(false);
    } catch (err) {
      console.error("❌ Error fetching borrowings:", err);
      setError("GAGAL MEMUAT DATA PEMINJAMAN.");

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }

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

  const getStatusBadge = (status) => {
    if (status === "returned") {
      return (
        <span className="px-3 py-1 bg-green-900 text-white font-bold text-xs tracking-wide uppercase">
          DIKEMBALIKAN
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-yellow-900 text-white font-bold text-xs tracking-wide uppercase">
        DIPINJAM
      </span>
    );
  };

  if (loading) {
    return (
      <>
        <AdminNavbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-lg tracking-wide">MEMUAT DATA PEMINJAMAN...</p>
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
          <h1 className="text-4xl font-bold tracking-tight text-[#5c4033]">DAFTAR PEMINJAMAN</h1>
          <p className="text-gray-700 tracking-wide mt-1">LIHAT SEMUA AKTIVITAS PEMINJAMAN BUKU</p>
        </div>

        {/* Table Container — Brutalist */}
        <div className="border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white p-6">
          <h2 className="text-xl font-bold tracking-wide mb-5">SEMUA PEMINJAMAN</h2>

          {error && (
            <div className="mb-5 p-4 border-2 border-red-700 bg-red-50 text-red-900 font-bold tracking-wide uppercase shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
              {error}
            </div>
          )}

          {borrowings.length === 0 ? (
            <div className="py-8 text-center text-gray-600 font-medium tracking-wide">
              BELUM ADA DATA PEMINJAMAN.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead className="border-b-2 border-black">
                  <tr>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">USER</th>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">BUKU</th>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">PINJAM</th>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">KEMBALI</th>
                    <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {borrowings.map((borrow) => (
                    <tr key={borrow.id} className="border-b border-gray-300 hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">
                        <div>{borrow.user?.name || "–"}</div>
                        <div className="text-xs text-gray-600">{borrow.user?.email || "–"}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div>{borrow.book?.title || "–"}</div>
                        <div className="text-xs text-gray-600">{borrow.book?.author || "–"}</div>
                      </td>
                      <td className="px-4 py-3">{formatDate(borrow.borrowed_at)}</td>
                      <td className="px-4 py-3">{formatDate(borrow.returned_at)}</td>
                      <td className="px-4 py-3">{getStatusBadge(borrow.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BorrowingPage;