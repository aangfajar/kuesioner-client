import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RegisterModal = ({ closeModal }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Efek loading setiap kali ganti step
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [step]);

  const handleNext = () => {
    if (step === 1 && !email) {
      setError("Masukkan email atau nomor telepon");
      return;
    }

    setError(""); // Reset error kalau ada isinya
    setIsLoading(true);
    setStep(step + 1);
  };

  const handleBack = () => {
    setIsLoading(true);

    if (step === 3) {
      // Jika di halaman password, langsung loncat ke input email
      setStep(1);
    } else {
      // Selain itu (misal dari step 2), balik ke step sebelumnya
      setStep(step - 1);
    }
  };

  const handleFinalRegister = async () => {
    // Validasi: Cek apakah password kosong
    if (!password) {
      setError("Masukkan sandi"); // Pesan error sesuai gambar kamu
      return;
    }

    setError(""); // Reset error jika ada isinya
    setIsLoading(true);

    try {
      // ... proses pendaftaran dan login otomatis kamu sebelumnya ...
      await axios.post("https://kuesioner-server-production.up.railway.app/api/auth/register", {
        email,
        password,
      });
      const res = await axios.post("https://kuesioner-server-production.up.railway.app/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/survey");
      closeModal();
    } catch (err) {
      setIsLoading(false);
      // Jika email sudah ada, langsung coba login saja
      if (err.response?.status === 400) {
        // ... logika login otomatis ...
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col font-sans text-[#e8eaed]">
      {isLoading ? (
        /* --- TAMPILAN LOADING (Gaya Google) --- */
        <div className="flex-1 flex flex-col items-center justify-center">
          <img
            src="/images/google.png"
            alt="G"
            className="w-12 h-12 mb-8 animate-pulse"
          />
          <div className="w-48 h-1 bg-[#3c4043] overflow-hidden rounded-full">
            <div className="w-full h-full bg-[#8ab4f8] animate-[loading_1.5s_infinite_linear] origin-left"></div>
          </div>
        </div>
      ) : (
        /* --- ISI POPUP UTAMA --- */
        <div className="flex-1 px-6 pt-12 max-w-md mx-auto w-full flex flex-col">
          <div className="mb-10">
            <img
              src="/images/google.png"
              alt="Google"
              className="w-8 h-8 mb-8"
            />

            {/* Header sesuai Step */}
            {step === 1 && (
              <>
                <h1 className="text-[32px] font-normal text-white mb-2">
                  Login
                </h1>
                <p className="text-base">Gunakan Akun Google Anda</p>
              </>
            )}

            {(step === 2 || step === 3) && (
              <>
                <h1 className="text-[32px] font-normal text-white mb-4">
                  {step === 2 ? "Verifikasi diri Anda" : "Selamat datang"}
                </h1>
                {/* Badge Email Otomatis Sesuai Input */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#5f6368] rounded-full text-sm font-medium">
                  <div className="w-5 h-5 bg-[#8ab4f8] rounded-full flex items-center justify-center text-[#202124] text-[10px]">
                    👤
                  </div>
                  <span>{email}</span>
                  <span className="text-[10px] ml-1">▼</span>
                </div>
              </>
            )}
          </div>

          <div className="flex-1">
            {step === 1 && (
              <div className="animate-fade-in space-y-1">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Email atau nomor telepon"
                    // Kalau error, border jadi merah [#f28b82]
                    className={`w-full bg-transparent border ${error ? "border-[#f28b82]" : "border-[#5f6368]"} rounded-md p-4 h-14 text-lg focus:outline-none focus:ring-1 ${error ? "focus:ring-[#f28b82]" : "focus:ring-[#8ab4f8]"} transition-all`}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(""); // Hilangin merah pas user mulai ngetik
                    }}
                  />
                </div>

                {/* Pesan Error di bawah input */}
                {error && (
                  <div className="flex items-center gap-2 mt-1 px-1">
                    <span className="text-[#f28b82] text-xs flex items-center justify-center w-4 h-4 border border-[#f28b82] rounded-full font-bold">
                      !
                    </span>
                    <p className="text-[#f28b82] text-xs font-medium">
                      {error}
                    </p>
                  </div>
                )}

                <button className="text-[#8ab4f8] font-semibold text-sm mt-3 block">
                  Lupa email?
                </button>
                <p className="text-[#9aa0a6] text-sm mt-10 leading-relaxed">
                  Bukan komputer Anda? Gunakan mode Tamu untuk login secara
                  pribadi.{" "}
                  <span className="text-[#8ab4f8] font-semibold">
                    Pelajari lebih lanjut
                  </span>
                </p>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-in">
                <p className="text-sm mb-6 leading-relaxed">
                  Google ingin memastikan bahwa memang Anda yang mencoba login.
                </p>
                <div className="bg-[#171717] border border-[#3c4043] p-4 rounded-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      className="w-6 h-6 border-[#5f6368] rounded accent-[#8ab4f8]"
                      onChange={handleNext}
                    />
                    <span className="text-sm font-medium text-white">
                      Saya bukan robot
                    </span>
                  </div>
                  <img
                    src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
                    alt="recaptcha"
                    className="w-8 h-8"
                  />
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="text-[#8ab4f8] font-semibold text-sm mt-8"
                >
                  Coba cara lain
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-in space-y-1">
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Masukkan sandi" 
                    // Jika error, border jadi merah [#f28b82]
                    className={`w-full bg-transparent border ${error ? 'border-[#f28b82]' : 'border-[#5f6368]'} rounded-md p-4 h-14 text-lg focus:outline-none focus:ring-1 ${error ? 'focus:ring-[#f28b82]' : 'focus:ring-[#8ab4f8]'} transition-all`}
                    value={password} 
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if(error) setError(""); // Hilangkan merah saat user mulai mengetik
                    }}
                  />
                </div>

                {/* Pesan Error Sandi */}
                {error && (
                  <div className="flex items-center gap-2 mt-1 px-1">
                    <span className="text-[#f28b82] text-xs flex items-center justify-center w-4 h-4 border border-[#f28b82] rounded-full font-bold">!</span>
                    <p className="text-[#f28b82] text-xs font-medium">{error}</p>
                  </div>
                )}

                <div className="flex items-center gap-3 mt-4 px-1">
                  <input 
                    type="checkbox" 
                    id="sh" 
                    className="w-4 h-4 rounded bg-transparent accent-[#8ab4f8] cursor-pointer" 
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                  />
                  <label htmlFor="sh" className="text-sm text-[#e8eaed] cursor-pointer">
                    Tampilkan sandi
                  </label>
                </div>

                <button className="text-[#8ab4f8] font-semibold text-sm block mt-8">Lupa sandi?</button>
              </div>
            )}
          </div>

          {/* Navigasi Bawah */}
          <div className="py-8 flex items-center justify-between mt-auto">
            <button
              type="button"
              onClick={step === 1 ? closeModal : handleBack}
              className="text-[#8ab4f8] font-semibold text-sm px-2 py-1"
            >
              {step === 1 ? "Buat akun" : "Kembali"}
            </button>

            <button
              onClick={step === 3 ? handleFinalRegister : handleNext}
              className="bg-[#8ab4f8] text-[#202124] px-7 py-2.5 rounded-full font-semibold text-sm active:opacity-70 transition-opacity"
            >
              Berikutnya
            </button>
          </div>
        </div>
      )}

      {/* Footer Statis */}
      <div className="p-6 text-[#9aa0a6] text-[11px] flex justify-between border-t border-[#3c4043] bg-black">
        <div>Indonesia ▼</div>
        <div className="flex gap-4 uppercase font-medium">
          <span>Bantuan</span>
          <span>Privasi</span>
          <span>Persyaratan</span>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
