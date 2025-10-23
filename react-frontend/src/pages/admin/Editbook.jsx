// src/pages/admin/EditBook.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import AdminNavbar from "../../components/AdminNavbar";
import { getCoverUrl } from "../../utils/coverUrl";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    publisher: "",
    year: "",
    stock: "",
    cover: null,
    _existingCover: "", // untuk menyimpan path cover lama
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://127.0.0.1:8000/api/books/${id}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      });
      const book = res.data;
      setFormData({
        title: book.title || "",
        author: book.author || "",
        publisher: book.publisher || "",
        year: book.year || "",
        stock: book.stock || 0,
        cover: null,
        _existingCover: book.cover || "",
      });
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("GAGAL MEMUAT DATA BUKU.");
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
      formDataToSend.append("year", formData.year);
      formDataToSend.append("stock", formData.stock);

      // Jika upload cover baru, kirim file
      if (formData.cover) {
        formDataToSend.append("cover", formData.cover);
      }

      await axios.post(
        `http://127.0.0.1:8000/api/books/${id}?_method=PUT`,
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("✅ Buku berhasil diperbarui!");
      navigate("/admin/books");
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Gagal memperbarui buku.";
      alert(`❌ ${msg}`);
    }
  };

  if (loading) {
    return (
      <>
        <AdminNavbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-lg tracking-wide">MEMUAT DATA BUKU...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <AdminNavbar />
        <div className="pt-24 text-center font-sans">
          <p className="text-red-700 font-bold tracking-wide">{error}</p>
          <button
            onClick={() => navigate("/admin/books")}
            className="mt-4 px-6 py-3 border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] bg-white font-bold tracking-wide uppercase hover:bg-gray-100"
          >
            KEMBALI KE DAFTAR
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <AdminNavbar />
      <div className="p-6 max-w-2xl mx-auto pt-24 font-sans">
        <div className="border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white p-6">
          <h1 className="text-2xl font-bold tracking-wide text-[#5c4033] mb-6 uppercase">EDIT BUKU</h1>

          {/* Preview Cover Saat Ini */}
          <div className="mb-6">
            <p className="text-sm font-bold tracking-wide mb-2">COVER SAAT INI</p>
            <img
              src={getCoverUrl(formData._existingCover)}
              alt="Cover saat ini"
              className="w-32 h-44 object-cover border-2 border-black"
              onError={(e) => {
                e.target.src = "/placeholder-book.png";
              }}
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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

            {/* Upload Cover Baru */}
            <div>
              <label className="block text-sm font-bold tracking-wide mb-2">GANTI COVER (Opsional)</label>
              <input
                type="file"
                name="cover"
                accept="image/*"
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-[#5c4033] font-medium tracking-wide uppercase text-sm"
              />
              {formData.cover && (
                <div className="mt-3">
                  <p className="text-xs text-gray-600 mb-1">PREVIEW BARU:</p>
                  <img
                    src={URL.createObjectURL(formData.cover)}
                    alt="Preview cover baru"
                    className="w-24 h-32 object-cover border border-black"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                type="submit"
                className="px-6 py-3 bg-[#5c4033] text-white font-bold tracking-wide uppercase border-2 border-[#5c4033] shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-white hover:text-[#5c4033] transition-all"
              >
                SIMPAN PERUBAHAN
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/books")}
                className="px-6 py-3 bg-white text-black font-bold tracking-wide uppercase border-2 border-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-gray-100"
              >
                BATAL
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditBook;