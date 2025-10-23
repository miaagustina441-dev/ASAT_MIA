import React, { useState } from "react";
import { Edit, Trash2 } from "lucide-react";

const BookCard = ({ book, onEdit, onDelete }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative bg-white rounded-2xl shadow hover:shadow-lg transition-all p-4 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={book.cover_url}
        alt={book.title}
        className="w-full h-64 object-cover rounded-lg mb-3"
      />
      <h3 className="font-semibold text-gray-800 text-lg">{book.title}</h3>
      <p className="text-sm text-gray-500 mb-2">oleh {book.author}</p>
      <p className="text-green-600 text-sm font-medium">
        Tersedia ({book.stock})
      </p>

      {hovered && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 rounded-2xl transition-all">
          <button
            onClick={() => onEdit(book)}
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => onDelete(book.id)}
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
          >
            <Trash2 size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default BookCard;
