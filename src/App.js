import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Survey from './pages/Survey';

function App() {
  return (
    <Router>
      {/* Container utama agar layar selalu di tengah & seukuran HP */}
      <div className="min-h-screen bg-gray-100 flex justify-center">
        <div className="w-full max-w-md bg-white min-h-screen shadow-xl">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/survey" element={<Survey />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;