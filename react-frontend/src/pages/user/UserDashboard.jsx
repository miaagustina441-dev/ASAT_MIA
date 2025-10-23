// src/pages/user/UserDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { getCoverUrl } from "../../utils/coverUrl";

const UserDashboard = () => {
  const [stats, setStats] = useState({
    totalBooks: 0,
    borrowedCount: 0,
    returnedCount: 0,
  });
  const [books, setBooks] = useState([]);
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
      // Ambil semua buku publik
      const booksRes = await axios.get("http://127.0.0.1:8000/api/books", {
        headers: { Accept: "application/json" },
      });

      // Ambil data peminjaman user
      const borrowingsRes = await axios.get("http://127.0.0.1:8000/api/my-borrowings", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });

      const borrowings = borrowingsRes.data || [];
      const borrowed = borrowings.filter(b => b.status === 'borrowed').length;
      const returned = borrowings.filter(b => b.status === 'returned').length;

      setStats({
        totalBooks: booksRes.data?.length || 0,
        borrowedCount: borrowed,
        returnedCount: returned,
      });

      setBooks(booksRes.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching user dashboard:", err);
      setError("GAGAL MEMUAT DATA DASHBOARD.");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-lg tracking-wide">MEMUAT DASHBOARD...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-24 text-center font-sans text-red-600">
          <p className="text-lg font-bold">{error}</p>
          <button
            onClick={fetchData}
            className="mt-4 px-4 py-2 bg-[#5c4033] text-white font-bold text-sm"
          >
            COBA LAGI
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* Konten Utama */}
      <div className="p-6 space-y-10 pt-32 max-w-7xl mx-auto"> {/* pt-32 agar tidak tertutup navbar */}
        
        {/* Hero Section */}
        <div
          className="bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-8 text-center"
          style={{ backgroundColor: "#f9f5f0" }}
        >
          <h1 className="text-4xl font-bold tracking-tight text-[#5c4033]">SELAMAT DATANG DI PERPUSTAKAAN DIGITAL</h1>
          <p className="text-gray-700 tracking-wide mt-2">
            Jelajahi koleksi buku, pinjam, dan kembangkan wawasanmu setiap hari.
          </p>
          <Link
            to="/user/borrow"
            className="mt-4 inline-block px-6 py-2 bg-[#5c4033] text-white font-bold tracking-wide uppercase border-2 border-[#5c4033] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-white hover:text-[#5c4033] transition-all"
          >
            PINJAM BUKU
          </Link>
        </div>

        {/* Statistik User — Brutalist Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { label: "TOTAL BUKU", value: stats.totalBooks },
            { label: "SEDANG DIPINJAM", value: stats.borrowedCount },
            { label: "SUDAH DIKEMBALIKAN", value: stats.returnedCount },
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

        {/* Daftar Buku Tersedia */}
        <div className="border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold tracking-wide uppercase">BUKU TERSEDIA</h2>
            <Link
              to="/user/borrow"
              className="text-[#5c4033] font-bold text-sm underline decoration-2 hover:decoration-black transition-all"
            >
              LIHAT SEMUA
            </Link>
          </div>

          {books.length === 0 ? (
            <p className="text-gray-600 font-medium tracking-wide">TIDAK ADA BUKU TERSEDIA SAAT INI.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.slice(0, 6).map((book) => (
                <div
                  key={book.id}
                  className="border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden transition-transform hover:scale-105"
                >
                  <div className="w-full h-64 overflow-hidden">
                    <img
                      src={getCoverUrl(book.cover)}
                      alt={book.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "/placeholder-book.png";
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#5c4033] line-clamp-2">{book.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">by {book.author}</p>
                    <Link
                      to={`/user/borrow`}
                      state={{ bookId: book.id }}
                      className="mt-3 block w-full text-center px-3 py-1 bg-[#5c4033] text-white font-bold text-xs tracking-wide uppercase hover:bg-[#4a3528] transition"
                    >
                      PINJAM
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;