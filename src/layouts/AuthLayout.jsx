import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import {
  ShieldCheck,
  Sparkles,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

const AuthLayout = () => {
  return (
    <div className="min-h-screen w-full bg-[#F4F7FA] flex flex-col lg:flex-row overflow-x-hidden">

      {/* 📱 PANEL DEKORATIF SISI KIRI (VERSI HP) */}
      {/* Ditampilkan ringkas khusus untuk layar ponsel/tablet agar footer dan header logo muat */}
      <div className="flex lg:hidden justify-between items-center w-full bg-gradient-to-br from-[#042825] via-[#0A4F48] to-[#127363] px-6 py-5 text-white shadow-md shrink-0 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#B9FF66] flex items-center justify-center shadow-md shrink-0">
            <ShieldCheck size={20} className="text-[#042825]" />
          </div>
          <div>
            <h1 className="text-xl font-black italic tracking-tight leading-none">SIPEKA</h1>
            <p className="text-[10px] text-white/70 tracking-wide mt-0.5">Smart Payroll System</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-[9px] font-bold uppercase tracking-wider text-[#B9FF66] shrink-0">
          <Sparkles size={10} /> Ecosystem
        </div>
      </div>

      {/* 💻 PANEL DEKORATIF SISI KIRI (VERSI LAPTOP/DESKTOP) */}
      {/* Sesuai setelan asal Anda, disembunyikan di layar ponsel dan ditampilkan eksklusif di layar lg ke atas */}
      <div className="hidden lg:flex flex-col justify-between relative w-[52%] bg-gradient-to-br from-[#042825] via-[#0A4F48] to-[#127363] overflow-hidden px-16 py-14 text-white shrink-0">
        {/* Blur Effects */}
        <div className="absolute -top-32 -left-32 w-[320px] h-[320px] bg-[#B9FF66]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[320px] h-[320px] bg-cyan-400/10 rounded-full blur-3xl" />

        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#B9FF66] flex items-center justify-center shadow-xl">
            <ShieldCheck size={28} className="text-[#042825]" />
          </div>
          <div>
            <h1 className="text-3xl font-black italic tracking-tight">SIPEKA</h1>
            <p className="text-sm text-white/70 tracking-wide">Smart Payroll System</p>
          </div>
        </div>

        {/* HERO */}
        <div className="max-w-[520px]">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-8">
            <Sparkles size={15} className="text-[#B9FF66]" />
            <span className="text-sm font-medium text-white/80">Smart Payroll Ecosystem</span>
          </div>

          <h2 className="text-[52px] leading-[1.1] font-black tracking-tight">
            Kelola Penggajian
            <span className="block text-[#B9FF66] mt-1">Lebih Cepat</span>
            <span className="block">dan Profesional</span>
          </h2>

          <p className="mt-7 text-[15px] leading-8 text-white/70 max-w-[470px]">
            Platform digital modern untuk otomatisasi penggajian pemanen sawit secara akurat, aman, dan real-time.
          </p>

          {/* FEATURES */}
          <div className="mt-12 space-y-5">
            {/* CARD 1 */}
            <div className="flex items-start gap-4 p-5 rounded-[28px] bg-white/8 border border-white/10 backdrop-blur-md">
              <div className="w-12 h-12 rounded-2xl bg-[#B9FF66]/15 flex items-center justify-center flex-shrink-0">
                <BarChart3 size={22} className="text-[#B9FF66]" />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-none">Analitik Real-Time</h3>
                <p className="mt-3 text-sm leading-7 text-white/65 break-words">
                  Pantau seluruh data penggajian dan performa panen secara cepat dan akurat.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="flex items-start gap-4 p-5 rounded-[28px] bg-white/8 border border-white/10 backdrop-blur-md">
              <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={22} className="text-cyan-300" />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-none">Aman & Stabil</h3>
                <p className="mt-3 text-sm leading-7 text-white/65 break-words">
                  Sistem modern dengan keamanan tinggi dan pengelolaan data terintegrasi.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER DESKTOP */}
        <div className="flex items-center justify-between border-t border-white/10 pt-6">
          <div>
            <p className="text-sm font-semibold text-white/75">Politeknik Caltex Riau</p>
            <p className="text-xs text-white/45 mt-1">© 2026 SIPEKA System</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-white/60">
            <span>Modern Dashboard</span>
            <ArrowRight size={15} />
          </div>
        </div>
      </div>

      {/* KANAN SIDE: KOTAK AREA FORM LOGIN */}
      <div className="flex-1 relative flex items-center justify-center px-4 sm:px-6 py-8 bg-[#F8FAFC] overflow-y-auto min-h-[calc(100vh-88px)] lg:min-h-screen">
        {/* BLUR BACKGROUND */}
        <div className="absolute top-10 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-[#0B5D54]/5 blur-3xl rounded-full" />
        <div className="absolute bottom-10 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-[#B9FF66]/10 blur-3xl rounded-full" />

        <div className="relative z-10 w-full max-w-[470px]">
          {/* FORM CONTAINER */}
          <div className="bg-white border border-slate-200/80 rounded-[28px] sm:rounded-[32px] shadow-[0_15px_40px_rgba(0,0,0,0.05)] p-6 md:p-10">
            <Suspense
              fallback={
                <div className="flex flex-col items-center justify-center py-12 sm:py-16">
                  <div className="w-10 h-10 border-4 border-[#0B5D54]/20 border-t-[#0B5D54] rounded-full animate-spin" />
                  <p className="mt-4 text-sm text-slate-500 font-medium animate-pulse">Loading...</p>
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </div>
        </div>
      </div>

      {/* FOOTER KHUSUS MOBILE (Diletakkan di bagian paling bawah halaman agar terlihat rapi dan proporsional) */}
      <div className="lg:hidden w-full bg-[#052E2B] px-6 py-6 text-white text-center border-t border-white/10 shrink-0">
         <p className="text-[11px] font-semibold text-white/85">Politeknik Caltex Riau</p>
         <p className="text-[9px] text-white/50 mt-1.5">© 2026 SIPEKA System • Smart Payroll Ecosystem</p>
      </div>

    </div>
  );
};

export default AuthLayout;