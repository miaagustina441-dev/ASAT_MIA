// src/pages/admin/AddBook.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";

const AddBookPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publisher: "",
    year: "",
    stock: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://127.0.0.1:8000/api/books",
        formData,
        {
          headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
        }
      );
      alert("✅ Buku berhasil ditambahkan!");
      navigate("/admin/books");
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Gagal menambahkan buku.";
      alert(`❌ ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AdminNavbar />
      <div className="p-6 max-w-2xl mx-auto pt-24">
        <div className="bg-white p-6 rounded-xl shadow border">
          <h1 className="text-2xl font-bold text-[#5c4033] mb-6">Tambah Buku Baru</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="title"
              placeholder="Judul Buku"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="text"
              name="author"
              placeholder="Penulis"
              value={formData.author}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="text"
              name="publisher"
              placeholder="Penerbit"
              value={formData.publisher}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="number"
              name="year"
              placeholder="Tahun Terbit"
              value={formData.year}
              onChange={handleChange}
              min="1900"
              max="2025"
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="number"
              name="stock"
              placeholder="Stok"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            <div className="flex space-x-3 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-[#5c4033] text-white rounded-lg hover:bg-[#3d2b1f] disabled:opacity-70"
              >
                {loading ? "Menyimpan..." : "Simpan Buku"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/books")}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddBookPage;