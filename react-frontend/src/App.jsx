// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Auth
import Login from "./pages/Login";
import Register from "./pages/Register";

// User
import UserDashboard from "./pages/user/UserDashboard";
import Profile from "./pages/user/Profile";
import BorrowBook from "./pages/user/BorrowBook";
import ReturnBook from "./pages/user/ReturnBook";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import BooksPage from "./pages/admin/Books";
import BorrowingPage from "./pages/admin/Borrowing";
// ❌ Hapus: AddBookPage
import EditBook from "./pages/admin/EditBook"; // opsional, bisa dihapus jika tidak dipakai

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User Routes */}
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute role="user">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/profile"
            element={
              <ProtectedRoute role="user">
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/borrow"
            element={
              <ProtectedRoute role="user">
                <BorrowBook />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/return"
            element={
              <ProtectedRoute role="user">
                <ReturnBook />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/books"
            element={
              <ProtectedRoute role="admin">
                <BooksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/borrowing"
            element={
              <ProtectedRoute role="admin">
                <BorrowingPage />
              </ProtectedRoute>
            }
          />
          {/* ❌ Hapus route add-book */}
          {/* Opsional: hapus juga EditBook jika tidak dipakai */}
          <Route
            path="/admin/books/:id/edit"
            element={
              <ProtectedRoute role="admin">
                <EditBook />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;