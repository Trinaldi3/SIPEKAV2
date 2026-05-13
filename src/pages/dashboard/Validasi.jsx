// VALIDASI.jsx

import React, { useRef, useState, useEffect } from 'react';
import {
  Signature,
  Check,
  X,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Wallet,
  Calendar,
  MapPinned,
  User,
  BadgeCheck,
  ArrowRight,
} from 'lucide-react';

const Validasi = () => {
  const canvasRef = useRef(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [isSigned, setIsSigned] = useState(false);

  // Dummy Data
  const dataTransaksi = {
    pemanen: 'Anto Wijaya',
    blok: 'B-12',
    totalUpah: 'Rp 425.000',
    tanggal: '12 Mei 2026',
  };

  useEffect(() => {
    const canvas = canvasRef.current;

    const ctx = canvas.getContext('2d');

    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#052E2B';
  }, []);

  // START DRAW
  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const rect = canvas.getBoundingClientRect();

    const x =
      (e.clientX || e.touches[0].clientX) - rect.left;

    const y =
      (e.clientY || e.touches[0].clientY) - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);

    setIsDrawing(true);
  };

  // DRAW
  const draw = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const rect = canvas.getBoundingClientRect();

    const x =
      (e.clientX || e.touches[0].clientX) - rect.left;

    const y =
      (e.clientY || e.touches[0].clientY) - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();

    setIsSigned(true);
  };

  // STOP
  const stopDrawing = () => {
    setIsDrawing(false);
  };

  // CLEAR
  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    setIsSigned(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">

      {/* HEADER */}
      <div className="relative overflow-hidden rounded-[34px] border border-slate-200 bg-gradient-to-br from-[#052E2B] via-[#0B5D54] to-[#12836F] p-8 md:p-10 shadow-[0_25px_60px_rgba(11,93,84,0.18)]">

        {/* Blur */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#B9FF66]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">

          {/* Left */}
          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-md mb-6">
              <Sparkles
                size={15}
                className="text-[#B9FF66]"
              />

              <span className="text-sm font-medium text-white/80">
                Payroll Validation System
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-white">
              Validasi
              <span className="block text-[#B9FF66]">
                Pembayaran Pemanen
              </span>
            </h1>

            <p className="mt-5 text-[15px] leading-8 text-white/65 max-w-xl">
              Konfirmasi pembayaran upah pemanen dengan
              tanda tangan digital secara aman, cepat,
              dan profesional.
            </p>

          </div>

          {/* Status Card */}
          <div className="w-full lg:w-[360px] rounded-[30px] border border-white/10 bg-white/10 backdrop-blur-xl p-7">

            <div className="flex items-center gap-3 mb-6">

              <div className="w-12 h-12 rounded-2xl bg-[#B9FF66]/15 flex items-center justify-center">
                <ShieldCheck
                  className="text-[#B9FF66]"
                  size={24}
                />
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/40 font-bold">
                  Security Status
                </p>

                <h3 className="text-white font-bold text-lg">
                  Validation Active
                </h3>
              </div>

            </div>

            <div className="space-y-4">

              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <span className="text-sm text-white/50">
                  Digital Signature
                </span>

                <span
                  className={`text-sm font-bold ${
                    isSigned
                      ? 'text-[#B9FF66]'
                      : 'text-white'
                  }`}
                >
                  {isSigned ? 'Signed' : 'Waiting'}
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <span className="text-sm text-white/50">
                  Data Protection
                </span>

                <span className="text-sm font-bold text-cyan-300">
                  Secure
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-sm text-white/50">
                  Payment Status
                </span>

                <span className="text-sm font-bold text-emerald-300">
                  Ready
                </span>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_350px] gap-8">

        {/* MAIN */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">

          {/* TITLE */}
          <div className="flex items-center justify-between mb-10">

            <div>
              <h3 className="text-2xl font-black text-[#052E2B]">
                Konfirmasi Pembayaran
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Pastikan data pembayaran sesuai sebelum
                validasi dilakukan.
              </p>
            </div>

            <div className="hidden md:flex w-14 h-14 rounded-2xl bg-[#0B5D54]/5 items-center justify-center">
              <BadgeCheck
                className="text-[#0B5D54]"
                size={28}
              />
            </div>

          </div>

          {/* DETAIL */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">

            <div className="rounded-3xl border border-slate-200 bg-[#FCFDFD] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0B5D54]/10 flex items-center justify-center">
                  <User
                    size={20}
                    className="text-[#0B5D54]"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400 font-bold">
                    Nama Pemanen
                  </p>

                  <h4 className="font-black text-[#052E2B] text-lg">
                    {dataTransaksi.pemanen}
                  </h4>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#FCFDFD] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0B5D54]/10 flex items-center justify-center">
                  <MapPinned
                    size={20}
                    className="text-[#0B5D54]"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400 font-bold">
                    Blok Kebun
                  </p>

                  <h4 className="font-black text-[#052E2B] text-lg">
                    {dataTransaksi.blok}
                  </h4>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#FCFDFD] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-emerald-100 flex items-center justify-center">
                  <Wallet
                    size={20}
                    className="text-emerald-600"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400 font-bold">
                    Total Diterima
                  </p>

                  <h4 className="font-black text-2xl text-emerald-600">
                    {dataTransaksi.totalUpah}
                  </h4>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#FCFDFD] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-cyan-100 flex items-center justify-center">
                  <Calendar
                    size={20}
                    className="text-cyan-600"
                  />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400 font-bold">
                    Tanggal
                  </p>

                  <h4 className="font-black text-[#052E2B] text-lg">
                    {dataTransaksi.tanggal}
                  </h4>
                </div>
              </div>
            </div>

          </div>

          {/* SIGNATURE */}
          <div className="space-y-5">

            <div className="flex items-center gap-3">
              <Signature
                size={20}
                className="text-[#0B5D54]"
              />

              <div>
                <h4 className="font-black text-[#052E2B]">
                  Tanda Tangan Digital
                </h4>

                <p className="text-sm text-slate-500">
                  Gunakan jari atau mouse untuk menandatangani.
                </p>
              </div>
            </div>

            <div className="relative">

              <canvas
                ref={canvasRef}
                width={900}
                height={260}
                className="
                  w-full
                  h-[260px]
                  rounded-[30px]
                  border-2
                  border-dashed
                  border-slate-200
                  bg-[#FCFDFD]
                  cursor-crosshair
                  touch-none
                "
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />

              {!isSigned && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

                  <div className="text-center">

                    <div className="w-16 h-16 rounded-3xl bg-[#0B5D54]/5 flex items-center justify-center mx-auto mb-4">
                      <Signature
                        size={28}
                        className="text-[#0B5D54]"
                      />
                    </div>

                    <p className="text-slate-400 font-semibold italic">
                      Silakan tanda tangan di area ini
                    </p>

                  </div>

                </div>
              )}

            </div>

            <button
              onClick={clearSignature}
              className="
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-slate-400
                hover:text-red-500
                transition-colors
              "
            >
              <RotateCcw size={16} />

              Ulangi Tanda Tangan
            </button>

          </div>

          {/* ACTION */}
          <div className="flex flex-col md:flex-row gap-5 mt-10">

            <button
              className="
                h-[58px]
                px-8
                rounded-2xl
                border
                border-slate-200
                bg-white
                text-slate-500
                font-semibold
                flex
                items-center
                justify-center
                gap-2
                hover:bg-slate-50
                transition-all
              "
            >
              <X size={18} />

              Batal
            </button>

            <button
              disabled={!isSigned}
              className={`
                group
                flex-1
                h-[58px]
                rounded-2xl
                font-bold
                flex
                items-center
                justify-center
                gap-2
                transition-all
                duration-300
                ${
                  isSigned
                    ? `
                      bg-gradient-to-r
                      from-[#052E2B]
                      via-[#0B5D54]
                      to-[#12836F]
                      text-white
                      shadow-[0_15px_35px_rgba(11,93,84,0.22)]
                      hover:-translate-y-0.5
                    `
                    : `
                      bg-slate-200
                      text-slate-400
                      cursor-not-allowed
                    `
                }
              `}
            >
              <Save size={18} />

              <span>Simpan Validasi</span>

              {isSigned && (
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              )}
            </button>

          </div>
        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">

          {/* INFO */}
          <div className="bg-white border border-slate-200 rounded-[30px] p-7 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">

            <h3 className="text-lg font-black text-[#052E2B] mb-6">
              Informasi Validasi
            </h3>

            <div className="space-y-5">

              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
                <p className="text-sm leading-7 text-emerald-700">
                  Semua data validasi akan tersimpan secara
                  otomatis ke sistem payroll SIPEKA.
                </p>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <span className="text-sm text-slate-500">
                  Metode Validasi
                </span>

                <span className="text-sm font-bold text-[#0B5D54]">
                  Digital
                </span>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <span className="text-sm text-slate-500">
                  Status Data
                </span>

                <span className="text-sm font-bold text-emerald-600">
                  Aman
                </span>
              </div>

              <div className="flex items-center justify-between pt-3">
                <span className="text-sm text-slate-500">
                  Sistem Sinkronisasi
                </span>

                <span className="text-sm font-bold text-cyan-600">
                  Real-Time
                </span>
              </div>

            </div>

          </div>

          {/* SECURITY */}
          <div className="rounded-[30px] border border-[#0B5D54]/10 bg-[#0B5D54]/5 p-7">

            <h3 className="text-lg font-black text-[#052E2B] mb-4">
              Keamanan Sistem
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              Tanda tangan digital digunakan sebagai bukti
              penerimaan pembayaran resmi dan terenkripsi
              di dalam sistem SIPEKA.
            </p>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Validasi;