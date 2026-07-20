import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import {
  Calculator, Save, AlertTriangle, CheckCircle2, Trash2, 
  User, MapPinned, Weight, Trees, Sparkles, ArrowRight,
  ChevronDown, Check, XCircle
} from 'lucide-react';

const InputPanen = () => {
  const [pemanenList, setPemanenList] = useState([]);
  const [formData, setFormData] = useState({
    id_pemanen: '',
    nama_pemanen_terpilih: '-- Pilih Pemanen --',
    blok: '',
    berat: '',
    kondisiLahan: 'Datar',
    denda: 0,
  });

  const [hasilHitung, setHasilHitung] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // State untuk Pop-up/Modal Notifikasi
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'success',
    title: '',
    message: ''
  });
  
  // State dan Ref untuk kontrol dropdown konvensional
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Menutup dropdown jika klik di luar area
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Mengambil daftar pemanen dari API
  useEffect(() => {
    const fetchPemanen = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/pemanen');
        setPemanenList(response.data.data);
      } catch (error) {
        console.error("Gagal mengambil data pemanen:", error);
      }
    };
    fetchPemanen();
  }, []);

  useEffect(() => {
    const hargaBase = 500;
    const koefisien = formData.kondisiLahan === 'Sulit' ? 1.2 : 1.0;
    const total = (parseFloat(formData.berat) || 0) * hargaBase * koefisien - (parseFloat(formData.denda) * 5000);
    setHasilHitung(total > 0 ? total : 0);
  }, [formData]);

  const handleReset = () => {
    setFormData({ 
      id_pemanen: '', 
      nama_pemanen_terpilih: '-- Pilih Pemanen --',
      blok: '', 
      berat: '', 
      kondisiLahan: 'Datar', 
      denda: 0 
    });
    setHasilHitung(0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const dataPayload = {
      id_pemanen: formData.id_pemanen,
      tanggal_panen: new Date().toISOString().split('T')[0],
      berat_buah: parseFloat(formData.berat),
      kategori_lahan: formData.kondisiLahan,
      denda_grading: parseFloat(formData.denda) * 5000,
      status_sinkron: 'Tersinkron',
    };

    try {
      await axios.post('http://127.0.0.1:8000/api/panen', dataPayload);
      setModalState({
        isOpen: true,
        type: 'success',
        title: 'Berhasil!',
        message: 'Data panen berhasil disimpan ke database.'
      });
      handleReset();
    } catch (error) {
      console.error("Error details:", error.response?.data || error);
      setModalState({
        isOpen: true,
        type: 'error',
        title: 'Gagal Menyimpan',
        message: error.response?.data?.message || 'Terjadi kesalahan saat menyimpan data.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 relative px-4 sm:px-6 lg:px-8">
      {/* HEADER */}
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[34px] border border-slate-200 bg-gradient-to-br from-[#052E2B] via-[#0B5D54] to-[#12836F] p-6 sm:p-8 md:p-10 shadow-[0_25px_60px_rgba(11,93,84,0.18)]">
        <div className="absolute -top-20 -right-20 w-56 h-56 sm:w-72 sm:h-72 bg-[#B9FF66]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-56 h-56 sm:w-72 sm:h-72 bg-cyan-400/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-md mb-4 sm:mb-6">
              <Sparkles size={14} className="text-[#B9FF66]" />
              <span className="text-sm font-medium text-white/80">Smart Harvest Calculation</span>
            </div>
            <h1 className="text-[28px] sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-white">
              Input Data Panen
              <span className="block text-[#B9FF66] mt-1">Otomatis & Real-Time</span>
            </h1>
          </div>
          
          <div className="w-full lg:w-[360px] rounded-[24px] sm:rounded-[30px] border border-white/10 bg-white/10 backdrop-blur-xl p-5 sm:p-7 shrink-0">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#B9FF66]/15 flex items-center justify-center shrink-0">
                <Calculator className="text-[#B9FF66]" size={22} />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white/40 font-bold">Estimasi Premi</p>
                <h3 className="text-white font-bold text-sm sm:text-lg">Perhitungan Otomatis</h3>
              </div>
            </div>
            <div className="py-5 sm:py-7 border-y border-white/10 text-center">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white/40 font-bold mb-2 sm:mb-3">Total Premi Bersih</p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#B9FF66]">
                Rp {hasilHitung.toLocaleString('id-ID')}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* FORM CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8">
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
          <div className="bg-white border border-slate-200 rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between mb-8 sm:mb-10">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#052E2B]">Form Input Panen</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500">Lengkapi seluruh data panen dengan benar.</p>
              </div>
              <div className="hidden md:flex w-14 h-14 rounded-2xl bg-[#0B5D54]/5 items-center justify-center shrink-0">
                <Calculator className="text-[#0B5D54]" size={28} />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
              {/* DROPDOWN NAMA PEMANEN */}
              <div className="space-y-2.5 sm:space-y-3">
                <label className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">Nama Pemanen</label>
                <div className="dropdown w-full" ref={dropdownRef}>
                  <button 
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full h-[52px] sm:h-[58px] pl-10 sm:pl-12 pr-4 rounded-2xl border border-slate-200 bg-[#FCFDFD] text-left outline-none transition-all duration-300 flex items-center justify-between focus:border-[#0B5D54] focus:ring-4 focus:ring-[#0B5D54]/10"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <User size={16} className="text-slate-400 shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold text-slate-700 truncate">{formData.nama_pemanen_terpilih}</span>
                    </div>
                    <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <ul className="dropdown-content menu w-full rounded-2xl bg-white border border-slate-200 shadow-xl p-2 z-50 mt-2 max-h-56 overflow-y-auto">
                      <li className="p-2 text-[11px] font-bold text-slate-400 border-b">Pilih Pemanen yang Terdaftar:</li>
                      {pemanenList.map((p) => (
                        <li key={p.id_pemanen}>
                          <button
                            type="button"
                            onClick={() => {
                              setFormData({ 
                                ...formData, 
                                id_pemanen: p.id_pemanen, 
                                nama_pemanen_terpilih: p.nama_pemanen 
                              });
                              setIsOpen(false);
                            }}
                            className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition-all text-xs sm:text-sm font-medium text-slate-700"
                          >
                            {p.nama_pemanen}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              
              <div className="space-y-2.5 sm:space-y-3">
                <label className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">Blok Kebun</label>
                <div className="relative group">
                  <MapPinned size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54]" />
                  <input type="text" required value={formData.blok} placeholder="Contoh: A-01" onChange={(e) => setFormData({ ...formData, blok: e.target.value })} className="w-full h-[52px] sm:h-[58px] pl-10 sm:pl-12 pr-4 rounded-2xl border border-slate-200 bg-[#FCFDFD] uppercase text-sm outline-none transition-all duration-300 focus:border-[#0B5D54] focus:ring-4 focus:ring-[#0B5D54]/10" />
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <label className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">Berat Buah</label>
                <div className="relative group">
                  <Weight size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0B5D54]" />
                  <input type="number" required value={formData.berat} placeholder="0" onChange={(e) => setFormData({ ...formData, berat: e.target.value })} className="w-full h-[52px] sm:h-[58px] pl-10 sm:pl-12 pr-4 rounded-2xl border border-slate-200 bg-[#FCFDFD] text-xl sm:text-2xl font-black text-[#052E2B] outline-none transition-all duration-300 focus:border-[#0B5D54] focus:ring-4 focus:ring-[#0B5D54]/10" />
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <label className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold text-slate-400">Kondisi Lahan</label>
                <div className="relative group">
                  <Trees size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select value={formData.kondisiLahan} onChange={(e) => setFormData({ ...formData, kondisiLahan: e.target.value })} className="w-full h-[52px] sm:h-[58px] pl-10 sm:pl-12 pr-4 rounded-2xl border border-slate-200 bg-[#FCFDFD] text-sm appearance-none outline-none transition-all duration-300 focus:border-[#0B5D54] focus:ring-4 focus:ring-[#0B5D54]/10">
                    <option value="Datar">Lahan Datar (1.0)</option>
                    <option value="Sulit">Lahan Sulit / Berbukit (1.2)</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="mt-6 sm:mt-8 space-y-2.5 sm:space-y-3">
              <label className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-bold text-red-400 flex items-center gap-2">
                <AlertTriangle size={13} /> Denda Buah Mentah
              </label>
              <input type="number" value={formData.denda} placeholder="0" onChange={(e) => setFormData({ ...formData, denda: e.target.value })} className="w-full h-[52px] sm:h-[58px] px-4 sm:px-5 rounded-2xl border border-red-100 bg-red-50 text-red-500 font-bold text-sm outline-none transition-all duration-300 focus:border-red-400 focus:ring-4 focus:ring-red-100" />
            </div>
          </div>

          {/* Tombol Aksi: Ditumpuk selebar penuh pada versi mobile, berjajar pada versi desktop */}
          <div className="flex flex-col-reverse sm:flex-row gap-4">
            <button type="button" onClick={handleReset} className="w-full sm:w-auto h-[52px] sm:h-[58px] px-6 sm:px-8 rounded-2xl border border-slate-200 bg-white text-slate-500 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
              <Trash2 size={16} /> Reset Form
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="group w-full sm:flex-1 h-[52px] sm:h-[58px] rounded-2xl bg-gradient-to-r from-[#052E2B] via-[#0B5D54] to-[#12836F] text-white font-bold shadow-[0_15px_35px_rgba(11,93,84,0.22)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed text-sm"
            >
              <div className="flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <span className="loading loading-spinner loading-sm text-white" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <>
                    <Save size={16} /> 
                    <span>Simpan Data Panen</span>
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </div>
            </button>
          </div>
        </form>

        {/* SIDEBAR */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-[24px] sm:rounded-[30px] p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0">
                <CheckCircle2 className="text-emerald-600" size={22} />
              </div>
              <div>
                <h3 className="font-bold text-[#052E2B] text-sm sm:text-base">Offline Mode</h3>
                <p className="text-[11px] sm:text-sm text-slate-500">Sinkronisasi aktif</p>
              </div>
            </div>
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                <p className="leading-6 text-emerald-700">Data akan tetap tersimpan otomatis ketika jaringan tidak stabil.</p>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:py-3 border-b border-slate-100">
                <span className="text-slate-500">Penyimpanan Lokal</span>
                <span className="font-bold text-emerald-600">Aktif</span>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:py-3">
                <span className="text-slate-500">Sinkronisasi Cloud</span>
                <span className="font-bold text-[#0B5D54]">Real-Time</span>
              </div>
            </div>
          </div>
          <div className="rounded-[24px] sm:rounded-[30px] border border-[#0B5D54]/10 bg-[#0B5D54]/5 p-6 sm:p-7">
            <h3 className="text-base sm:text-lg font-black text-[#052E2B] mb-4">Informasi Perhitungan</h3>
            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Harga per Kg</span>
                <span className="font-bold text-[#052E2B]">Rp 500</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Denda Mentah</span>
                <span className="font-bold text-red-500">Rp 5.000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Koefisien Sulit</span>
                <span className="font-bold text-orange-500">1.2x</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- KUSTOM MODAL/POP-UP CANTIK --- */}
      {modalState.isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          {/* Backdrop Gelap */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
            onClick={() => setModalState({ ...modalState, isOpen: false })}
          />
          
          {/* Kotak Dialog */}
          <div className="relative bg-white w-full max-w-sm rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200">
            {modalState.type === 'success' ? (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5 sm:mb-6 ring-8 ring-emerald-50/50">
                <Check size={28} className="text-emerald-600" />
              </div>
            ) : (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-50 flex items-center justify-center mb-5 sm:mb-6 ring-8 ring-red-50/50">
                <XCircle size={28} className="text-red-600" />
              </div>
            )}
            
            <h4 className="text-lg sm:text-xl font-black text-slate-800 mb-1.5">{modalState.title}</h4>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 sm:mb-8 leading-relaxed max-w-xs">{modalState.message}</p>
            
            <button 
              onClick={() => setModalState({ ...modalState, isOpen: false })}
              className={`w-full py-3.5 rounded-2xl font-bold text-white shadow-lg transition-all duration-300 text-sm ${
                modalState.type === 'success' 
                  ? 'bg-gradient-to-r from-[#052E2B] via-[#0B5D54] to-[#12836F] shadow-[0_10px_25px_rgba(11,93,84,0.25)] hover:-translate-y-0.5' 
                  : 'bg-red-600 shadow-[0_10px_25px_rgba(220,38,38,0.25)] hover:bg-red-700'
              }`}
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InputPanen;