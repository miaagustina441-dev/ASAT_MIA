// Register.jsx
import React, { useState } from "react";
import axios from "axios";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/register",
        formData,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      alert("✅ Registrasi berhasil! Silakan login.");
      window.location.href = "/login";
    } catch (err) {
      let message = "❌ Terjadi kesalahan saat registrasi. Silakan coba lagi.";

      if (err.response) {
        const { status, data } = err.response;

        if (status === 422) {
          // Validasi Laravel (required, min, unique, dll)
          const errors = data.errors || {};
          const firstField = Object.keys(errors)[0];
          const firstError = errors[firstField]?.[0];
          message = firstError ? `❌ ${firstError}` : "❌ Data tidak valid.";
        } else if (status === 409 || status === 400) {
          // Conflict: email sudah ada
          if (data?.message?.toLowerCase().includes("email")) {
            message = "❌ Email ini sudah terdaftar. Gunakan email lain.";
          } else {
            message = `❌ ${data.message || "Registrasi gagal."}`;
          }
        } else if (status === 500) {
          message = "❌ Server sedang bermasalah. Coba lagi nanti.";
        } else if (data?.message) {
          message = `❌ ${data.message}`;
        }
      } else if (err.request) {
        message = "❌ Gagal terhubung ke server. Pastikan backend berjalan.";
      }

      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <div className="w-1/2 relative overflow-hidden">
        <img
          src="https://cdn.cosmos.so/af7ebab1-054a-447e-8310-36a7b4086b76?format=jpeg"
          alt="Hot air balloons"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      <div className="w-1/2 flex flex-col justify-center px-12 py-8 space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Travel with us</h1>
          <h2 className="text-3xl font-semibold text-gray-700">Join us today</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            required
            disabled={loading}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            required
            disabled={loading}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            required
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-black text-white rounded-lg hover:bg-gray-800 transition disabled:opacity-70"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="pt-4">
          <p className="text-sm text-gray-600 mb-2">Already have an account?</p>
          <a
            href="/login"
            className="w-full block text-center py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
          >
            Log in
          </a>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;