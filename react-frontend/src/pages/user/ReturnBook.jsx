// src/pages/user/ReturnBook.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

const ReturnBook = () => {
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBorrowings();
  }, []);

  const fetchBorrowings = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Silakan login.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get("http://127.0.0.1:8000/api/my-borrowings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const borrowed = res.data.filter(b => b.status === 'borrowed');
      setBorrowings(borrowed);
      setLoading(false);
    } catch (err) {
      setError("Gagal memuat daftar peminjaman.");
      setLoading(false);
    }
  };

  const handleReturn = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/borrowings/${id}/return`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Buku berhasil dikembalikan!");
      fetchBorrowings(); // refresh data
    } catch (err) {
      alert("❌ Gagal mengembalikan buku.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-lg tracking-wide">MEMUAT DATA...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="p-6 pt-32 max-w-7xl mx-auto">
        <div className="border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold tracking-wide uppercase text-[#5c4033]">KEMBALIKAN BUKU</h1>
            <Link
              to="/user/dashboard"
              className="text-[#5c4033] font-bold text-sm underline decoration-2 hover:decoration-black"
            >
              KEMBALI KE DASHBOARD
            </Link>
          </div>

          {error && <p className="text-red-600 mb-4">{error}</p>}

          {borrowings.length === 0 ? (
            <p className="text-gray-600">Tidak ada buku yang sedang dipinjam.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead className="border-b-2 border-black">
                  <tr>
                    <th className="px-4 py-3 text-left font-bold uppercase text-sm">BUKU</th>
                    <th className="px-4 py-3 text-left font-bold uppercase text-sm">TANGGAL PINJAM</th>
                    <th className="px-4 py-3 text-left font-bold uppercase text-sm">AKSI</th>
                  </tr>
                </thead>
                <tbody>
                  {borrowings.map((borrow) => (
                    <tr key={borrow.id} className="border-b border-gray-300">
                      <td className="px-4 py-3 font-medium">
                        {borrow.book?.title || "–"} oleh {borrow.book?.author || "–"}
                      </td>
                      <td className="px-4 py-3">
                        {new Date(borrow.borrowed_at).toLocaleDateString("id-ID")}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleReturn(borrow.id)}
                          className="px-4 py-1 bg-[#5c4033] text-white font-bold text-xs tracking-wide uppercase hover:bg-[#4a3528]"
                        >
                          KEMBALIKAN
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReturnBook;