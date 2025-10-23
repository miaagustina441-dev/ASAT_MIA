export const getBooks = () => api.get("/books");
export const deleteBook = (id) => api.delete(`/books/${id}`);
export const updateBook = (id, data) => api.put(`/books/${id}`, data);
export const createBook = (data) => api.post("/books", data);