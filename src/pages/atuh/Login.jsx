// LOGIN.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full">

      {/* HEADER */}
      <div className="mb-8">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B5D54]/5 border border-[#0B5D54]/10 mb-6">
          <ShieldCheck size={14} className="text-[#0B5D54]" />

          <span className="text-xs font-semibold text-[#0B5D54] tracking-wide">
            Secure Login Access
          </span>
        </div>

        <h2 className="text-[36px] md:text-[42px] leading-[1.1] font-black tracking-tight text-[#042825]">
          Selamat Datang
          <span className="block text-[#0B5D54] mt-1">
            Admin SIPEKA
          </span>
        </h2>

        <p className="mt-5 text-[14px] leading-7 text-slate-500 max-w-[340px]">
          Masukkan username dan password untuk mengakses dashboard sistem payroll.
        </p>

      </div>

      {/* FORM */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/dashboard');
        }}
        className="space-y-6"
      >

        {/* USERNAME */}
        <div className="space-y-2">

          <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 ml-1">
            Username
          </label>

          <div className="relative group">

            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54] transition-colors"
            />

            <input
              type="text"
              placeholder="Masukkan username"
              className="
                w-full
                h-[58px]
                pl-12
                pr-4
                rounded-2xl
                border
                border-slate-200
                bg-[#FCFDFD]
                text-[14px]
                font-medium
                text-[#042825]
                placeholder:text-slate-400
                outline-none
                transition-all
                duration-300
                focus:border-[#0B5D54]
                focus:ring-4
                focus:ring-[#0B5D54]/10
              "
            />

          </div>
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">

          <div className="flex items-center justify-between">

            <label className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 ml-1">
              Password
            </label>

            <button
              type="button"
              className="text-[11px] font-semibold text-[#0B5D54] hover:underline"
            >
              Lupa Password?
            </button>

          </div>

          <div className="relative group">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54] transition-colors"
            />

            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="
                w-full
                h-[58px]
                pl-12
                pr-12
                rounded-2xl
                border
                border-slate-200
                bg-[#FCFDFD]
                text-[14px]
                font-medium
                text-[#042825]
                placeholder:text-slate-400
                outline-none
                transition-all
                duration-300
                focus:border-[#0B5D54]
                focus:ring-4
                focus:ring-[#0B5D54]/10
              "
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B5D54] transition-colors"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>
        </div>

        {/* REMEMBER */}
        <div className="flex items-center justify-between pt-1">

          <label className="flex items-center gap-3 cursor-pointer">

            <input
              type="checkbox"
              className="w-4 h-4 rounded border-slate-300 text-[#0B5D54] focus:ring-[#0B5D54]/20"
            />

            <span className="text-[13px] font-medium text-slate-600">
              Ingat saya
            </span>

          </label>

          <span className="text-[11px] font-semibold text-slate-400">
            Protected System
          </span>

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="
            group
            relative
            overflow-hidden
            w-full
            h-[58px]
            rounded-2xl
            bg-gradient-to-r
            from-[#042825]
            via-[#0B5D54]
            to-[#127363]
            text-white
            text-[14px]
            font-semibold
            tracking-wide
            shadow-[0_15px_35px_rgba(11,93,84,0.22)]
            transition-all
            duration-300
            hover:-translate-y-1
            hover:shadow-[0_20px_45px_rgba(11,93,84,0.30)]
          "
        >

          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative flex items-center justify-center gap-2">

            <span>Masuk ke Dashboard</span>

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />

          </div>

        </button>

      </form>

      {/* FOOTER */}
      <div className="mt-8 pt-6 border-t border-slate-100">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-[13px] font-semibold text-slate-600">
              SIPEKA System
            </p>

            <p className="text-[11px] text-slate-400 mt-1">
              Teknik Informatika • PCR
            </p>

          </div>

          <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-100">

            <span className="text-[10px] font-bold tracking-[0.15em] text-emerald-700">
              SECURE
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;