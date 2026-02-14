import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import RegisterModal from "../components/RegisterModal";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Email dan sandi harus diisi");
      return;
    }

    try {
      const res = await axios.post(
        "https://kuesioner-server-production.up.railway.app/api/auth/login",
        { email, password },
      );
      localStorage.setItem("token", res.data.token);
      navigate("/survey");
    } catch (err) {
      setError("Email atau sandi salah!");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#000000] text-[#e8eaed] font-sans">
      <div className="flex-1 flex flex-col justify-center px-8 max-w-md mx-auto w-full">
        {/* Header Nama Website */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
            KuesionerKu
          </h1>
          <p className="text-[#9aa0a6] text-sm">
            Silakan masuk untuk mengisi kuesioner
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <input
              type="email"
              placeholder="Email"
              className={`w-full h-14 px-4 bg-transparent border ${error ? "border-[#f28b82]" : "border-[#5f6368]"} rounded-lg focus:ring-1 focus:ring-blue-400 outline-none transition-all`}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
            />
          </div>

          <div className="space-y-1">
            <input
              type="password"
              placeholder="Sandi"
              className={`w-full h-14 px-4 bg-transparent border ${error ? "border-[#f28b82]" : "border-[#5f6368]"} rounded-lg focus:ring-1 focus:ring-blue-400 outline-none transition-all`}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
          </div>

          {error && (
            <p className="text-[#f28b82] text-xs px-1 font-medium italic">
              *{error}
            </p>
          )}

          <div className="flex justify-between items-center pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="text-blue-400 font-semibold text-sm hover:underline"
            >
              Buat akun
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-black px-8 py-2.5 rounded-full font-bold active:scale-95 transition-transform"
            >
              Berikutnya
            </button>
          </div>
        </form>

        <div className="mt-12">
          <div className="relative flex py-5 items-center">
            <div className="flex-grow border-t border-[#3c4043]"></div>
            <span className="flex-shrink mx-4 text-gray-500 text-xs uppercase">
              Atau
            </span>
            <div className="flex-grow border-t border-[#3c4043]"></div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full h-14 mt-4 border border-[#5f6368] rounded-full flex items-center justify-center gap-4 bg-white hover:bg-gray-100 transition-all shadow-lg active:scale-95"
          >
            <img
              src="/images/google.png"
              alt="google"
              className="w-6 h-6 object-contain"
            />
            <span className="text-gray-900 font-semibold text-sm">
              Daftar dengan Akun Google
            </span>
          </button>
        </div>
      </div>

      {/* Footer Copyright */}
      <footer className="p-8 text-center border-t border-[#3c4043]">
        <p className="text-[#9aa0a6] text-xs">© 2026 KuesionerKu Project</p>
      </footer>
      {isModalOpen && (
        <RegisterModal closeModal={() => setIsModalOpen(false)} />
      )}
    </div>
  );
};

export default Login;
