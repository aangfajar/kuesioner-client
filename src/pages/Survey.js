import React, { useState } from 'react';

const Survey = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [answers, setAnswers] = useState({ q1: "", q2: "", q3: "" });

  const totalSteps = 10;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      setIsSubmitted(true);
    } catch (err) {
      setIsLoading(false);
      alert('Gagal mengirim. Pastikan server sudah jalan ya!');
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#000000] flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 bg-[#8ab4f8]/10 rounded-full flex items-center justify-center mb-8 border border-[#8ab4f8]/30">
          <span className="text-5xl">✅</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Jawaban Terkirim!</h1>
        <p className="text-[#9aa0a6] text-lg leading-relaxed max-w-xs mx-auto">
          Terima kasih banyak! Kontribusimu sangat berarti untuk pengembangan <span className="text-[#8ab4f8] font-semibold">KuesionerKu</span> kedepannya.
        </p>
      </div>
    );
  }

  const QuestionCard = ({ label, options, field }) => (
    <div className="space-y-6">
      <label className="block text-xl font-medium leading-relaxed text-white">
        {label}
      </label>
      <div className="space-y-3">
        {options.map((opt) => (
          <button 
            key={opt}
            onClick={() => setAnswers({...answers, [field]: opt})}
            className={`w-full p-4 rounded-2xl border-2 text-left transition-all font-medium ${
              answers[field] === opt 
              ? 'border-[#8ab4f8] bg-[#8ab4f8]/10 text-[#8ab4f8]' 
              : 'border-[#3c4043] text-[#9aa0a6] hover:bg-[#1f1f1f]'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#000000] text-[#e8eaed] flex flex-col font-sans">
      
      {/* --- PROGRESS BAR GAYA GOOGLE --- */}
      <div className="fixed top-0 left-0 w-full h-1 bg-[#3c4043] z-50">
        <div 
          className="h-full bg-[#8ab4f8] transition-all duration-700 ease-in-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex-1 p-6 pt-16 max-w-md mx-auto w-full flex flex-col">
        
        {/* Header */}
        <div className="mb-10">
          <span className="text-[#8ab4f8] font-medium text-sm">Pertanyaan {step} dari {totalSteps}</span>
          <h1 className="text-3xl font-semibold text-white mt-2">KuesionerKu</h1>
        </div>

        {/* --- AREA PERTANYAAN --- */}
<div className="flex-1 animate-fade-in">
  {/* Step 1: Kesan Pertama */}
  {step === 1 && (
    <QuestionCard 
      label="Bagaimana kesan pertama kamu saat melihat tampilan (UI) KuesionerKu?"
      options={["Sangat Menarik", "Menarik", "Biasa Saja", "Kurang Menarik"]}
      field="q1"
    />
  )}

  {/* Step 2: Kemudahan Pendaftaran */}
  {step === 2 && (
    <QuestionCard 
      label="Seberapa mudah alur pendaftaran (Register) Menggunakan Google yang kami sediakan?"
      options={["Sangat Mudah", "Mudah", "Lumayan", "Membingungkan"]}
      field="q2"
    />
  )}

  {/* Step 3: Kecepatan/Loading */}
  {step === 3 && (
    <QuestionCard 
      label="Apakah efek loading dan transisi antar halaman terasa lancar di perangkatmu?"
      options={["Sangat Lancar", "Lancar", "Agak Lambat", "Sering Macet"]}
      field="q3"
    />
  )}

  {/* Step 4: Fitur Dark Mode */}
  {step === 4 && (
    <QuestionCard 
      label="Menurutmu, apakah tema Dark Mode saat ini sudah nyaman untuk mata?"
      options={["Sangat Nyaman", "Nyaman", "Biasa Saja", "Terlalu Gelap"]}
      field="q4"
    />
  )}

  {/* Step 5: Urgensi Website */}
  {step === 5 && (
    <QuestionCard 
      label="Seberapa butuh platform kuesioner simpel seperti ini untuk kegiatan di kampus?"
      options={["Sangat Butuh", "Butuh", "Mungkin Butuh", "Tidak Butuh"]}
      field="q5"
    />
  )}

  {/* Step 6: Keamanan Data */}
  {step === 6 && (
    <QuestionCard 
      label="Seberapa percaya kamu terhadap keamanan data di website ini (fitur Login/Register)?"
      options={["Sangat Percaya", "Percaya", "Ragu-ragu", "Tidak Percaya"]}
      field="q6"
    />
  )}

  {/* Step 7: Saran Perbaikan (Text Input) */}
  {step === 7 && (
    <div className="space-y-6">
      <label className="block text-xl font-medium leading-relaxed text-white">
        Fitur apa yang paling ingin kamu tambahkan di KuesionerKu selanjutnya?
      </label>
      <textarea 
        className="w-full p-4 bg-[#1f1f1f] border border-[#5f6368] rounded-2xl text-lg focus:border-[#8ab4f8] focus:ring-1 focus:ring-[#8ab4f8] outline-none transition-all h-40"
        placeholder="Contoh: Grafik hasil, Ekspor Excel, dll..."
        value={answers.q7}
        onChange={(e) => setAnswers({...answers, q7: e.target.value})}
      />
    </div>
  )}

  {/* Step 8: Fitur Utama Pembuat Kuesioner */}
  {step === 8 && (
    <QuestionCard 
      label="Fitur pembuatan kuesioner mana yang paling kamu butuhkan?"
      options={[
        "Drag & Drop (Geser posisi pertanyaan)",
        "Banyak Tipe Input (Pilihan ganda, Isian, Skala)",
        "Template Kuesioner (Tinggal pakai)",
        "Bisa Upload Gambar di Pertanyaan"
      ]}
      field="q8"
    />
  )}

  {/* Step 9: Analisis & Export */}
  {step === 9 && (
    <QuestionCard 
      label="Bagaimana cara kamu ingin melihat hasil survey?"
      options={[
        "Grafik otomatis (Pie Chart/Bar Chart)",
        "Download file Excel/CSV",
        "Notifikasi Email setiap ada jawaban masuk",
        "Ringkasan teks otomatis pakai AI"
      ]}
      field="q9"
    />
  )}

  {/* Step 10: Fitur Sosial & Kolaborasi */}
  {step === 10 && (
    <QuestionCard 
      label="Jika bisa ajak teman, fitur kolaborasi apa yang paling menarik?"
      options={[
        "Edit kuesioner bareng teman (Real-time)",
        "Share hasil survey ke media sosial",
        "Komentar/Diskusi di setiap jawaban",
        "Sistem poin/reward buat pengisi survey"
      ]}
      field="q10"
    />
  )}
</div>

        {/* --- TOMBOL NAVIGASI BAWAH --- */}
        <div className="mt-auto py-10 flex gap-4">
          {step > 1 && (
            <button 
              onClick={handleBack}
              className="flex-1 h-14 rounded-full font-bold text-[#8ab4f8] border border-[#5f6368] active:bg-[#8ab4f8]/10 transition-colors"
            >
              Kembali
            </button>
          )}
          
          <button 
            disabled={isLoading}
            onClick={step === totalSteps ? handleSubmit : handleNext}
            className={`h-14 bg-[#8ab4f8] text-[#202124] rounded-full font-bold shadow-lg transition-all active:scale-95 ${
              step === 1 ? 'w-full' : 'flex-[2]'
            }`}
          >
            {isLoading ? "Mengirim..." : (step === totalSteps ? "Kirim Jawaban" : "Lanjut")}
          </button>
        </div>

      </div>

      {/* Footer Copyright */}
      <footer className="p-6 text-center border-t border-[#3c4043] bg-black">
        <p className="text-[#9aa0a6] text-[10px] uppercase tracking-widest font-medium">
          © 2026 KuesionerKu Project - Magang Team
        </p>
      </footer>
    </div>
  );
};

export default Survey;