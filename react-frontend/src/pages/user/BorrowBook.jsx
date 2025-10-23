// src/pages/user/BorrowBook.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { getCoverUrl } from "../../utils/coverUrl";

const BorrowBook = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/books");
      setBooks(res.data || []);
    } catch (err) {
      setError("Gagal memuat daftar buku.");
    } finally {
      setLoading(false);
    }
  };

  const handleBorrow = async (bookId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Silakan login terlebih dahulu.");
      navigate("/login");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/borrowings",
        { book_id: bookId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("✅ Buku berhasil dipinjam!");
      navigate("/user/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Gagal meminjam buku.";
      alert(`❌ ${msg}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-lg tracking-wide">MEMUAT DAFTAR BUKU...</p>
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
            <h1 className="text-2xl font-bold tracking-wide uppercase text-[#5c4033]">PINJAM BUKU</h1>
            <Link
              to="/user/dashboard"
              className="text-[#5c4033] font-bold text-sm underline decoration-2 hover:decoration-black transition-all"
            >
              KEMBALI KE DASHBOARD
            </Link>
          </div>

          {error && <p className="text-red-600 mb-4">{error}</p>}

          {books.length === 0 ? (
            <p className="text-gray-600 font-medium tracking-wide">TIDAK ADA BUKU TERSEDIA SAAT INI.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden"
                >
                  <div className="w-full h-64 overflow-hidden">
                    <img
                      src={getCoverUrl(book.cover)}
                      alt={book.title}
                      className="w-full h-full object-cover"
                      onError={(e) => (e.target.src = "/placeholder-book.png")}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[#5c4033] line-clamp-2">{book.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">by {book.author}</p>
                    <p className="text-xs text-gray-500 mt-2">Stok: {book.stock}</p>
                    <button
                      onClick={() => handleBorrow(book.id)}
                      disabled={book.stock <= 0}
                      className={`mt-3 w-full py-2 font-bold text-xs tracking-wide uppercase ${
                        book.stock <= 0
                          ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                          : "bg-[#5c4033] text-white hover:bg-[#4a3528] transition"
                      }`}
                    >
                      {book.stock <= 0 ? "HABIS" : "PINJAM"}
                    </button>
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

export default BorrowBook;