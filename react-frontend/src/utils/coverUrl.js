// src/utils/coverUrl.js
export const getCoverUrl = (coverPath) => {
  if (!coverPath) return "/placeholder-book.png";
  if (coverPath.startsWith("http")) return coverPath;
  return `http://127.0.0.1:8000/storage/${coverPath}`;
};