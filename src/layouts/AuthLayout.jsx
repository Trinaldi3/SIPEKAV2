// AUTHLAYOUT.jsx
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
    <div className="min-h-screen w-full bg-[#F4F7FA] flex overflow-hidden">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex relative w-[52%] bg-gradient-to-br from-[#042825] via-[#0A4F48]
       to-[#127363] overflow-hidden">

        {/* Blur Effects */}
        <div className="absolute -top-32 -left-32 w-[320px] h-[320px] bg-[#B9FF66]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[320px] h-[320px] bg-cyan-400/10 rounded-full blur-3xl" />

        {/* HAPUS GRID YANG GARIS-GARIS */}

        <div className="relative z-10 flex flex-col justify-between w-full px-16 py-14 text-white">

          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#B9FF66] flex items-center justify-center shadow-xl">
              <ShieldCheck size={28} className="text-[#042825]" />
            </div>

            <div>
              <h1 className="text-3xl font-black italic tracking-tight">
                SIPEKA
              </h1>

              <p className="text-sm text-white/70 tracking-wide">
                Smart Payroll System
              </p>
            </div>
          </div>

          {/* HERO */}
          <div className="max-w-[520px]">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border
             border-white/10 backdrop-blur-md mb-8">
              <Sparkles size={15} className="text-[#B9FF66]" />

              <span className="text-sm font-medium text-white/80">
                Smart Payroll Ecosystem
              </span>
            </div>

            <h2 className="text-[52px] leading-[1.1] font-black tracking-tight">
              Kelola Penggajian
              <span className="block text-[#B9FF66] mt-1">
                Lebih Cepat
              </span>
              <span className="block">
                dan Profesional
              </span>
            </h2>

            <p className="mt-7 text-[15px] leading-8 text-white/70 max-w-[470px]">
              Platform digital modern untuk otomatisasi penggajian
              pemanen sawit secara akurat, aman, dan real-time.
            </p>

            {/* FEATURES */}
            <div className="mt-12 space-y-5">

              {/* CARD 1 */}
              <div className="flex items-start gap-4 p-5 rounded-[28px] bg-white/8 border
               border-white/10 backdrop-blur-md">

                <div className="w-12 h-12 rounded-2xl bg-[#B9FF66]/15 flex items-center 
                justify-center flex-shrink-0">
                  <BarChart3 size={22} className="text-[#B9FF66]" />
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-semibold leading-none">
                    Analitik Real-Time
                  </h3>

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
                  <h3 className="text-lg font-semibold leading-none">
                    Aman & Stabil
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/65 break-words">
                    Sistem modern dengan keamanan tinggi dan pengelolaan data terintegrasi.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between border-t border-white/10 pt-6">

            <div>
              <p className="text-sm font-semibold text-white/75">
                Politeknik Caltex Riau
              </p>

              <p className="text-xs text-white/45 mt-1">
                © 2026 SIPEKA System
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-white/60">
              <span>Modern Dashboard</span>
              <ArrowRight size={15} />
            </div>

          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 relative flex items-center justify-center px-6 py-10 bg-[#F8FAFC] overflow-y-auto">

        {/* BLUR */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#0B5D54]/5 blur-3xl rounded-full" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#B9FF66]/10 blur-3xl rounded-full" />

        <div className="relative z-10 w-full max-w-[470px]">

          {/* MOBILE LOGO */}
          <div className="flex lg:hidden items-center justify-center gap-3 mb-8">

            <div className="w-12 h-12 rounded-2xl bg-[#0B5D54] flex items-center justify-center shadow-lg">
              <ShieldCheck className="text-[#B9FF66]" size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-black italic text-[#042825]">
                SIPEKA
              </h1>

              <p className="text-xs text-slate-500">
                Smart Payroll System
              </p>
            </div>

          </div>

          {/* FORM CONTAINER */}
          <div className="bg-white border border-slate-200 rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-8 md:p-10">

            <Suspense
              fallback={
                <div className="flex flex-col items-center justify-center py-16">

                  <div className="w-10 h-10 border-4 border-[#0B5D54]/20 border-t-[#0B5D54] rounded-full animate-spin" />

                  <p className="mt-4 text-sm text-slate-500 font-medium">
                    Loading...
                  </p>

                </div>
              }
            >
              <Outlet />
            </Suspense>

          </div>

        </div>
      </div>
    </div>
  );
};

export default AuthLayout;