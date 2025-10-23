import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import axios from "axios";

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBooks, setFilteredBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        // sementara dummy, nanti ganti ke backend: http://127.0.0.1:8000/api/books
        const res = await axios.get("https://openlibrary.org/subjects/fantasy.json?limit=9");
        const data = res.data.works.map((item) => ({
          id: item.key,
          title: item.title,
          author: item.authors?.[0]?.name || "Unknown Author",
          cover: item.cover_id
            ? `https://covers.openlibrary.org/b/id/${item.cover_id}-L.jpg`
            : "https://via.placeholder.com/300x400?text=No+Cover",
        }));
        setBooks(data);
        setFilteredBooks(data);
      } catch (err) {
        console.error("Gagal memuat data buku:", err);
      }
    };
    fetchBooks();
  }, []);

  // Filter saat user mengetik di search bar
  useEffect(() => {
    const filtered = books.filter((book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBooks(filtered);
  }, [searchTerm, books]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header Section */}
      <section className="text-center py-10 bg-gradient-to-r from-yellow-700 to-yellow-500 text-white">
        <h1 className="text-4xl font-bold mb-2">Katalog Buku 📚</h1>
        <p className="text-lg opacity-90">Temukan dan pinjam buku favoritmu dengan mudah</p>
      </section>

      {/* Search Bar */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <input
          type="text"
          placeholder="Cari buku berdasarkan judul..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-600 focus:outline-none"
        />
      </div>

      {/* Books Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-72 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-800">{book.title}</h3>
                <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
                <button className="w-full py-2 bg-yellow-700 text-white rounded-lg hover:bg-yellow-800 transition">
                  Pinjam Buku
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10 text-lg">
            Buku tidak ditemukan 😢
          </p>
        )}
      </section>
    </div>
  );
};

export default BookCatalog;