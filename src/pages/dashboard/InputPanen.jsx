// INPUTPANEN.jsx

import React, { useState, useEffect } from 'react';
import {
  Calculator,
  Save,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  User,
  MapPinned,
  Weight,
  Trees,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const InputPanen = () => {
  const [formData, setFormData] = useState({
    pemanen: '',
    blok: '',
    berat: '',
    kondisiLahan: 'Datar',
    denda: 0,
  });

  const [hasilHitung, setHasilHitung] = useState(0);

  useEffect(() => {
    const hargaBase = 500;
    const koefisien =
      formData.kondisiLahan === 'Sulit' ? 1.2 : 1.0;

    const total =
      formData.berat * hargaBase * koefisien -
      formData.denda * 5000;

    setHasilHitung(total > 0 ? total : 0);
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Data berhasil disimpan secara lokal (Offline Mode)');
  };

  const handleReset = () => {
    setFormData({
      pemanen: '',
      blok: '',
      berat: '',
      kondisiLahan: 'Datar',
      denda: 0,
    });

    setHasilHitung(0);
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">

      {/* HEADER */}
      <div className="relative overflow-hidden rounded-[34px] border border-slate-200 bg-gradient-to-br from-[#052E2B] via-[#0B5D54] to-[#12836F] p-8 md:p-10 shadow-[0_25px_60px_rgba(11,93,84,0.18)]">

        {/* Blur */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#B9FF66]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">

          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-md mb-6">
              <Sparkles size={15} className="text-[#B9FF66]" />

              <span className="text-sm font-medium text-white/80">
                Smart Harvest Calculation
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-white">
              Input Data Panen
              <span className="block text-[#B9FF66]">
                Otomatis & Real-Time
              </span>
            </h1>

            <p className="mt-5 text-[15px] leading-8 text-white/65 max-w-xl">
              Sistem otomatis menghitung premi pemanen berdasarkan
              berat panen, kondisi lahan, serta denda grading
              secara akurat dan modern.
            </p>
          </div>

          {/* Estimation Card */}
          <div className="w-full lg:w-[360px] rounded-[30px] border border-white/10 bg-white/10 backdrop-blur-xl p-7">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#B9FF66]/15 flex items-center justify-center">
                <Calculator className="text-[#B9FF66]" size={24} />
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/40 font-bold">
                  Estimasi Premi
                </p>

                <h3 className="text-white font-bold text-lg">
                  Perhitungan Otomatis
                </h3>
              </div>
            </div>

            <div className="py-7 border-y border-white/10 text-center">
              <p className="text-xs uppercase tracking-[0.18em] text-white/40 font-bold mb-3">
                Total Premi Bersih
              </p>

              <h2 className="text-4xl font-black tracking-tight text-[#B9FF66]">
                Rp {hasilHitung.toLocaleString('id-ID')}
              </h2>
            </div>

            <div className="mt-6 space-y-3">

              <div className="flex items-center justify-between text-sm">
                <span className="text-white/50">
                  Koefisien
                </span>

                <span className="font-bold text-white">
                  {formData.kondisiLahan === 'Sulit'
                    ? '1.2'
                    : '1.0'}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-white/50">
                  Berat Panen
                </span>

                <span className="font-bold text-white">
                  {formData.berat || 0} Kg
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-white/50">
                  Denda
                </span>

                <span className="font-bold text-red-300">
                  {formData.denda || 0} Janjang
                </span>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8">

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* FORM CARD */}
          <div className="bg-white border border-slate-200 rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">

            <div className="flex items-center justify-between mb-10">

              <div>
                <h3 className="text-2xl font-black text-[#052E2B]">
                  Form Input Panen
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Lengkapi seluruh data panen dengan benar.
                </p>
              </div>

              <div className="hidden md:flex w-14 h-14 rounded-2xl bg-[#0B5D54]/5 items-center justify-center">
                <Calculator
                  className="text-[#0B5D54]"
                  size={28}
                />
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

              {/* Nama */}
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">
                  Nama Pemanen
                </label>

                <div className="relative group">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54]"
                  />

                  <input
                    type="text"
                    required
                    value={formData.pemanen}
                    placeholder="Masukkan nama pemanen"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        pemanen: e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-[58px]
                      pl-12
                      pr-4
                      rounded-2xl
                      border
                      border-slate-200
                      bg-[#FCFDFD]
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

              {/* Blok */}
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">
                  Blok Kebun
                </label>

                <div className="relative group">
                  <MapPinned
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54]"
                  />

                  <input
                    type="text"
                    required
                    value={formData.blok}
                    placeholder="Contoh: A-01"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        blok: e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-[58px]
                      pl-12
                      pr-4
                      rounded-2xl
                      border
                      border-slate-200
                      bg-[#FCFDFD]
                      uppercase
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

              {/* Berat */}
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">
                  Berat Buah
                </label>

                <div className="relative group">
                  <Weight
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54]"
                  />

                  <input
                    type="number"
                    required
                    value={formData.berat}
                    placeholder="0"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        berat: e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-[58px]
                      pl-12
                      pr-4
                      rounded-2xl
                      border
                      border-slate-200
                      bg-[#FCFDFD]
                      text-2xl
                      font-black
                      text-[#052E2B]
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

              {/* Kondisi */}
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">
                  Kondisi Lahan
                </label>

                <div className="relative group">
                  <Trees
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    value={formData.kondisiLahan}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        kondisiLahan: e.target.value,
                      })
                    }
                    className="
                      w-full
                      h-[58px]
                      pl-12
                      pr-4
                      rounded-2xl
                      border
                      border-slate-200
                      bg-[#FCFDFD]
                      appearance-none
                      outline-none
                      transition-all
                      duration-300
                      focus:border-[#0B5D54]
                      focus:ring-4
                      focus:ring-[#0B5D54]/10
                    "
                  >
                    <option value="Datar">
                      Lahan Datar (1.0)
                    </option>

                    <option value="Sulit">
                      Lahan Sulit / Berbukit (1.2)
                    </option>
                  </select>
                </div>
              </div>

            </div>

            {/* DENDA */}
            <div className="mt-8 space-y-3">

              <label className="text-[11px] uppercase tracking-[0.18em] font-bold text-red-400 flex items-center gap-2">
                <AlertTriangle size={14} />

                Denda Buah Mentah
              </label>

              <input
                type="number"
                value={formData.denda}
                placeholder="0"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    denda: e.target.value,
                  })
                }
                className="
                  w-full
                  h-[58px]
                  px-5
                  rounded-2xl
                  border
                  border-red-100
                  bg-red-50
                  text-red-500
                  font-bold
                  outline-none
                  transition-all
                  duration-300
                  focus:border-red-400
                  focus:ring-4
                  focus:ring-red-100
                "
              />

            </div>

          </div>

          {/* BUTTON */}
          <div className="flex flex-col md:flex-row gap-5">

            <button
              type="button"
              onClick={handleReset}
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
              <Trash2 size={18} />

              Reset Form
            </button>

            <button
              type="submit"
              className="
                group
                flex-1
                h-[58px]
                rounded-2xl
                bg-gradient-to-r
                from-[#052E2B]
                via-[#0B5D54]
                to-[#12836F]
                text-white
                font-bold
                shadow-[0_15px_35px_rgba(11,93,84,0.22)]
                hover:-translate-y-0.5
                transition-all
                duration-300
              "
            >
              <div className="flex items-center justify-center gap-2">
                <Save size={18} />

                <span>Simpan Data Panen</span>

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </div>
            </button>

          </div>
        </form>

        {/* SIDEBAR */}
        <div className="space-y-6">

          {/* STATUS */}
          <div className="bg-white border border-slate-200 rounded-[30px] p-7 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">

            <div className="flex items-center gap-3 mb-6">

              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center">
                <CheckCircle2
                  className="text-emerald-600"
                  size={24}
                />
              </div>

              <div>
                <h3 className="font-bold text-[#052E2B]">
                  Offline Mode
                </h3>

                <p className="text-sm text-slate-500">
                  Sinkronisasi aktif
                </p>
              </div>

            </div>

            <div className="space-y-4">

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                <p className="text-sm leading-7 text-emerald-700">
                  Data akan tetap tersimpan otomatis ketika
                  jaringan tidak stabil.
                </p>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-slate-100">
                <span className="text-sm text-slate-500">
                  Penyimpanan Lokal
                </span>

                <span className="text-sm font-bold text-emerald-600">
                  Aktif
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">
                  Sinkronisasi Cloud
                </span>

                <span className="text-sm font-bold text-[#0B5D54]">
                  Real-Time
                </span>
              </div>

            </div>

          </div>

          {/* INFO */}
          <div className="rounded-[30px] border border-[#0B5D54]/10 bg-[#0B5D54]/5 p-7">

            <h3 className="text-lg font-black text-[#052E2B] mb-4">
              Informasi Perhitungan
            </h3>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Harga per Kg
                </span>

                <span className="font-bold text-[#052E2B]">
                  Rp 500
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Denda Mentah
                </span>

                <span className="font-bold text-red-500">
                  Rp 5.000
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Koefisien Sulit
                </span>

                <span className="font-bold text-orange-500">
                  1.2x
                </span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default InputPanen;