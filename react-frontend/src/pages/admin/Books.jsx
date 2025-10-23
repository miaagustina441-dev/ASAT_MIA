// src/pages/admin/Books.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";
import { getCoverUrl } from "../../utils/coverUrl";

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalBorrowed: 0,
    totalReturned: 0,
    totalAvailable: 0,
  });

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publisher: "",
    year: "",
    stock: "",
    cover: null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooksAndStats();
  }, []);

  const fetchBooksAndStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://127.0.0.1:8000/api/admin/books", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });
      setBooks(res.data.books || []);
      setStats(res.data.stats || {});
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cover") {
      setFormData({ ...formData, cover: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("author", formData.author);
    formDataToSend.append("publisher", formData.publisher);
    formDataToSend.append("year", formData.year); // ✅ Tambahkan ini
    formDataToSend.append("stock", formData.stock); // ✅ Tambahkan ini
    if (formData.cover) {
      formDataToSend.append("cover", formData.cover);
    }

    await axios.post(
      "http://127.0.0.1:8000/api/books",
      formDataToSend,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("✅ Buku berhasil ditambahkan!");
    fetchBooksAndStats();
    setFormData({
      title: "",
      author: "",
      publisher: "",
      year: "", // reset
      stock: "", // reset
      cover: null,
    });
  } catch (err) {
    console.error(err);
    const msg = err.response?.data?.message || "Gagal menambahkan buku.";
    alert(`❌ ${msg}`);
  }
};

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus buku ini?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://127.0.0.1:8000/api/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Buku berhasil dihapus!");
      fetchBooksAndStats();
    } catch (err) {
      console.error(err);
      alert("❌ Gagal menghapus buku.");
    }
  };

  if (loading) {
    return (
      <>
        <AdminNavbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-lg tracking-wide">MEMUAT DATA...</p>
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
          <h1 className="text-4xl font-bold tracking-tight text-[#5c4033]">DAFTAR BUKU</h1>
          <p className="text-gray-700 tracking-wide mt-1">Kelola koleksi buku perpustakaan</p>
        </div>

        {/* Statistik — Brutalist Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "TOTAL BUKU", value: stats.totalBooks },
            { label: "DIPINJAM", value: stats.totalBorrowed },
            { label: "DIKEMBALIKAN", value: stats.totalReturned },
            { label: "TERSEDIA", value: stats.totalAvailable },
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

        {/* Form Tambah Buku — Brutalist Form */}
        <div className="border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white p-6">
          <h2 className="text-xl font-bold tracking-wide mb-5">TAMBAH BUKU BARU</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                name="title"
                placeholder="JUDUL BUKU"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-[#5c4033] font-medium tracking-wide uppercase text-sm"
                required
              />
              <input
                type="text"
                name="author"
                placeholder="PENULIS"
                value={formData.author}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-[#5c4033] font-medium tracking-wide uppercase text-sm"
                required
              />
              <input
                type="text"
                name="publisher"
                placeholder="PENERBIT"
                value={formData.publisher}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-[#5c4033] font-medium tracking-wide uppercase text-sm"
                required
              />
              <input
                type="number"
                name="year"
                placeholder="TAHUN TERBIT"
                value={formData.year}
                onChange={handleChange}
                min="1900"
                max="2025"
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-[#5c4033] font-medium tracking-wide uppercase text-sm"
                required
              />
              <input
                type="number"
                name="stock"
                placeholder="STOK"
                value={formData.stock}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-[#5c4033] font-medium tracking-wide uppercase text-sm"
                required
              />

              {/* Input Upload Cover */}
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-bold tracking-wide mb-2">COVER BUKU</label>
                <input
                  type="file"
                  name="cover"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-[#5c4033] font-medium tracking-wide uppercase text-sm"
                />
                {formData.cover && (
                  <div className="mt-3">
                    <p className="text-xs text-gray-600 mb-1">Preview:</p>
                    <img
                      src={URL.createObjectURL(formData.cover)}
                      alt="Preview cover"
                      className="w-24 h-32 object-cover border border-black"
                    />
                  </div>
                )}
              </div>
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[#5c4033] text-white font-bold tracking-wide uppercase border-2 border-[#5c4033] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-white hover:text-[#5c4033] transition-all duration-200"
            >
              TAMBAH BUKU
            </button>
          </form>
        </div>

        {/* Daftar Buku — Brutalist Table */}
        <div className="border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white p-6">
          <h2 className="text-xl font-bold tracking-wide mb-5">DAFTAR BUKU</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-black">
                  <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">Cover</th>
                  <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">Judul</th>
                  <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">Penulis</th>
                  <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">Penerbit</th>
                  <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">Tahun</th>
                  <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">Stok</th>
                  <th className="px-4 py-3 text-left font-bold tracking-wide uppercase text-sm">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {books.length > 0 ? (
                  books.map((book) => (
                    <tr key={book.id} className="border-b border-gray-300 hover:bg-gray-50">
                      <td className="px-4 py-3 w-24">
                        <img
                          src={getCoverUrl(book.cover)}
                          alt={book.title}
                          className="w-16 h-24 object-cover border border-black"
                          onError={(e) => {
                            e.target.src = "/placeholder-book.png";
                          }}
                        />
                      </td>
                      <td className="px-4 py-3 font-medium">{book.title}</td>
                      <td className="px-4 py-3">{book.author}</td>
                      <td className="px-4 py-3">{book.publisher}</td>
                      <td className="px-4 py-3">{book.year}</td>
                      <td className="px-4 py-3">{book.stock}</td>
                      <td className="px-4 py-3 space-x-4">
                        <Link
                          to={`/admin/books/${book.id}/edit`}
                          className="font-bold text-[#5c4033] underline decoration-2 decoration-[#5c4033] hover:decoration-black transition-all"
                        >
                          EDIT
                        </Link>
                        <button
                          onClick={() => handleDelete(book.id)}
                          className="font-bold text-red-700 underline decoration-2 decoration-red-700 hover:decoration-red-900 transition-all"
                        >
                          HAPUS
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-4 py-8 text-center text-gray-600 font-medium">
                      TIDAK ADA BUKU.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default BooksPage;