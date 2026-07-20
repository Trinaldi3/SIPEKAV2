import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  User,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
} from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  
  // State untuk input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login', {
        email,
        password,
      });

      const { access_token, role, id_pemanen } = response.data;

      // Simpan token dan role ke localStorage
      localStorage.setItem('token', access_token);
      localStorage.setItem('role', role);

      // Navigasi berdasarkan role
      if (role === 'admin') {
        navigate('/dashboard');
      } else if (role === 'pemanen') {
        navigate(`/rincian-premi/${id_pemanen}`);
      }
    } catch (error) {
      console.error("Login gagal:", error);
      alert("Email atau password salah. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Ditambahkan padding horizontal (px-4) dan flex center agar form tidak menempel di pinggir layar HP
    <div className="w-full max-w-md mx-auto px-4 sm:px-0 flex flex-col justify-center min-h-[80vh]">
      {/* HEADER */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B5D54]/5 border border-[#0B5D54]/10 mb-6">
          <ShieldCheck size={14} className="text-[#0B5D54]" />
          <span className="text-xs font-semibold text-[#0B5D54] tracking-wide">
            Secure Login Access
          </span>
        </div>
        {/* Ukuran font judul diubah sedikit menyesuaikan layar kecil namun tetap besar di laptop */}
        <h2 className="text-[28px] sm:text-[36px] md:text-[42px] leading-[1.1] font-black tracking-tight text-[#042825]">
          Selamat Datang
          <span className="block text-[#0B5D54] mt-1">SIPEKA System</span>
        </h2>
        <p className="mt-5 text-[13px] sm:text-[14px] leading-7 text-slate-500 max-w-[340px]">
          Masukkan email dan password untuk mengakses sistem.
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleLogin} className="space-y-6">
        {/* EMAIL */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 ml-1">
            Email
          </label>
          <div className="relative group">
            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54] transition-colors" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              required
              // Tinggi input sedikit disesuaikan untuk kenyamanan tap di layar HP (h-[52px] di hp, h-[58px] di layar besar)
              className="w-full h-[52px] sm:h-[58px] pl-12 pr-4 rounded-2xl border border-slate-200 bg-[#FCFDFD] text-[13px] sm:text-[14px] font-medium text-[#042825] outline-none transition-all focus:border-[#0B5D54] focus:ring-4 focus:ring-[#0B5D54]/10"
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 ml-1">
              Password
            </label>
          </div>
          <div className="relative group">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54] transition-colors" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full h-[52px] sm:h-[58px] pl-12 pr-12 rounded-2xl border border-slate-200 bg-[#FCFDFD] text-[13px] sm:text-[14px] font-medium text-[#042825] outline-none transition-all focus:border-[#0B5D54] focus:ring-4 focus:ring-[#0B5D54]/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B5D54] transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="group relative w-full h-[52px] sm:h-[58px] rounded-2xl bg-gradient-to-r from-[#042825] via-[#0B5D54] to-[#127363] text-white font-semibold tracking-wide shadow-lg transition-all hover:-translate-y-1 disabled:opacity-50"
        >
          {loading ? "Memproses..." : (
            <div className="flex items-center justify-center gap-2">
              <span>Masuk ke Sistem</span>
              <ArrowRight size={18} />
            </div>
          )}
        </button>
      </form>
    </div>
  );
};

export default Login;