// Login.jsx
import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/login",
        { email, password },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      const { token, user } = res.data;
      const role = user?.role || "user";

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("userName", user.name); // opsional
      localStorage.setItem("userEmail", user.email); // opsional  

      alert("✅ Login berhasil!");
      window.location.href = role === "admin" ? "/admin/dashboard" : "/user/dashboard";
    } catch (err) {
      let message = "❌ Terjadi kesalahan saat login. Silakan coba lagi.";

      if (err.response) {
        const { status, data } = err.response;

        if (status === 401) {
          message = "❌ Email atau password salah.";
        } else if (status === 422) {
          // Validasi Laravel (jarang di login, tapi aman)
          const errors = data.errors || {};
          const firstError = Object.values(errors)[0]?.[0];
          message = firstError ? `❌ ${firstError}` : "❌ Data tidak valid.";
        } else if (status === 500) {
          message = "❌ Server sedang bermasalah. Coba lagi nanti.";
        } else if (data?.message) {
          message = `❌ ${data.message}`;
        }
      } else if (err.request) {
        // Tidak ada respons (server mati, CORS, dll)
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
          src="https://cdn.cosmos.so/903a46f0-0e55-45a8-88e5-dc7d2639b852?format=jpeg"
          alt="Book theme"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-20"></div>
      </div>

      <div className="w-1/2 flex flex-col p-12 justify-center space-y-6">
        <h1 className="text-3xl font-bold text-brown-700">Log in</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-brown-400"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-brown-400"
              required
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-[#5c4033] text-white rounded-lg hover:bg-[#3d2b1f] disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="text-sm text-gray-600">
          Belum punya akun?{" "}
          <a href="/register" className="text-[#5c4033] hover:underline">
            Daftar di sini
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;