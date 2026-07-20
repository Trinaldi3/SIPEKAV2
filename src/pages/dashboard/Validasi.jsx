import React, { useRef, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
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
  Trees,
  User,
  BadgeCheck,
  ArrowRight,
  AlertCircle,
  Upload,
  ImagePlus,
  XCircle,
} from 'lucide-react';

const Validasi = () => {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { id_panen } = useParams(); 

  const [isDrawing, setIsDrawing] = useState(false);
  const [isSigned, setIsSigned] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // State untuk Pop-up/Modal Kustom
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'success', // 'success' atau 'error'
    title: '',
    message: '',
    onConfirm: null,
  });

  const [dataTransaksi, setDataTransaksi] = useState({
    pemanen: 'Memuat...',
    lahan: '-',
    totalUpah: 'Rp 0',
    tanggal: '-',
    upah_kotor: 0,
    potongan_denda: 0,
    upah_clean: 0,
  });

  // --- State BARU: Upload Bukti Pembayaran ---
  const [buktiBayar, setBuktiBayar] = useState(null); // base64 string bukti pembayaran
  const [buktiPreview, setBuktiPreview] = useState(null); // { name, url } untuk preview thumbnail

  // Mengambil data panen spesifik saat komponen dimuat
  useEffect(() => {
    const fetchDetailPanen = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/panen/${id_panen}`);
        const panen = response.data.data;

        // Kalkulasi upah disamakan dengan dashboard
        const hargaBase = 500;
        const koefisien = panen.kategori_lahan === 'Sulit' ? 1.2 : 1.0;
        const upahKotor = parseFloat(panen.berat_buah || 0) * hargaBase * koefisien;
        const denda = parseFloat(panen.denda_grading || 0);
        const totalBersih = upahKotor - denda;

        setDataTransaksi({
          pemanen: panen.pemanen?.nama_pemanen || 'Pemanen Tidak Ditemukan',
          lahan: panen.kategori_lahan || '-', 
          totalUpah: `Rp ${(totalBersih > 0 ? totalBersih : 0).toLocaleString('id-ID')}`,
          tanggal: panen.tanggal_panen,
          upah_kotor: upahKotor,
          potongan_denda: denda,
          upah_clean: totalBersih > 0 ? totalBersih : 0,
        });
      } catch (error) {
        console.error('Gagal mengambil data validasi:', error);
        setModalState({
          isOpen: true,
          type: 'error',
          title: 'Gagal Memuat Data',
          message: 'Terjadi kesalahan saat mengambil detail data panen dari server.',
        });
      }
    };

    if (id_panen) {
      fetchDetailPanen();
    }

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#052E2B';
    }
  }, [id_panen]);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    ctx.lineTo(x, y);
    ctx.stroke();
    setIsSigned(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setIsSigned(false);
  };

  // --- Handler BARU: Upload Bukti Pembayaran ---
  const handleBuktiChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setModalState({
        isOpen: true,
        type: 'error',
        title: 'Format File Tidak Didukung',
        message: 'Silakan unggah bukti pembayaran dalam format gambar (JPG, PNG, atau sejenisnya).',
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setBuktiBayar(reader.result); // base64 string, siap dikirim ke backend
      setBuktiPreview({ name: file.name, url: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBukti = () => {
    setBuktiBayar(null);
    setBuktiPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSaveValidation = async () => {
    if (!isSigned) {
      setModalState({
        isOpen: true,
        type: 'error',
        title: 'Tanda Tangan Belum Diisi',
        message: 'Silakan buat tanda tangan digital di area kanvas terlebih dahulu sebelum menyimpan validasi.',
      });
      return;
    }
    
    setIsLoading(true);

    const canvas = canvasRef.current;
    const signatureData = canvas.toDataURL('image/png');
    const periode = dataTransaksi.tanggal !== '-' ? dataTransaksi.tanggal.substring(0, 7) : new Date().toISOString().substring(0, 7);

    const payload = {
      id_panen: id_panen,
      upah_kotor: dataTransaksi.upah_kotor,
      potongan_denda: dataTransaksi.potongan_denda,
      upah_clean: dataTransaksi.upah_clean,
      periode_rekap: periode,
      signature_data: signatureData,
      bukti_pembayaran: buktiBayar, // dikirim sebagai base64, null jika tidak diunggah
    };

    try {
      await axios.post('http://127.0.0.1:8000/api/gaji', payload);
      
      // Update status bayar panen menjadi lunas (1)
      await axios.put(`http://127.0.0.1:8000/api/panen/${id_panen}/status`, {
        status_bayar: 1
      });

      setModalState({
        isOpen: true,
        type: 'success',
        title: 'Berhasil!',
        message: 'Validasi pembayaran dan tanda tangan berhasil disimpan ke dalam sistem SIPEKA.',
        onConfirm: () => navigate('/dashboard'),
      });

    } catch (error) {
      console.error('Error saat menyimpan validasi:', error.response?.data || error);
      const serverMessage = error.response?.data?.message || error.message;
      setModalState({
        isOpen: true,
        type: 'error',
        title: 'Penyimpanan Gagal',
        message: `Terjadi kendala pada peladen: ${serverMessage}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 px-4 sm:px-6 lg:px-8">
      {/* HEADER */}
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[34px] border border-slate-200 bg-gradient-to-br from-[#052E2B] via-[#0B5D54] to-[#12836F] p-6 sm:p-8 md:p-10 shadow-[0_25px_60px_rgba(11,93,84,0.18)]">
        <div className="absolute -top-20 -right-20 w-56 h-56 sm:w-72 sm:h-72 bg-[#B9FF66]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-56 h-56 sm:w-72 sm:h-72 bg-cyan-400/10 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-md mb-4 sm:mb-6">
              <Sparkles size={14} className="text-[#B9FF66]" />
              <span className="text-sm font-medium text-white/80">Payroll Validation System</span>
            </div>

            <h1 className="text-[28px] sm:text-4xl md:text-5xl font-black leading-tight tracking-tight text-white">
              Validasi
              <span className="block text-[#B9FF66] mt-1">Pembayaran Pemanen</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-xs sm:text-[15px] leading-7 sm:leading-8 text-white/65 max-w-xl">
              Konfirmasi pembayaran upah pemanen dengan tanda tangan digital secara aman, cepat, dan profesional.
            </p>
          </div>

          <div className="w-full lg:w-[360px] rounded-[24px] sm:rounded-[30px] border border-white/10 bg-white/10 backdrop-blur-xl p-5 sm:p-7 shrink-0">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#B9FF66]/15 flex items-center justify-center shrink-0">
                <ShieldCheck className="text-[#B9FF66]" size={22} />
              </div>

              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white/40 font-bold">Security Status</p>
                <h3 className="text-white font-bold text-sm sm:text-lg">Validation Active</h3>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <div className="flex items-center justify-between py-2.5 sm:py-3 border-b border-white/10">
                <span className="text-white/50">Digital Signature</span>
                <span className={`font-bold ${isSigned ? 'text-[#B9FF66]' : 'text-white'}`}>
                  {isSigned ? 'Signed' : 'Waiting'}
                </span>
              </div>

              <div className="flex items-center justify-between py-2.5 sm:py-3 border-b border-white/10">
                <span className="text-white/50">Data Protection</span>
                <span className="font-bold text-cyan-300">Secure</span>
              </div>

              <div className="flex items-center justify-between pt-2.5 sm:pt-3">
                <span className="text-white/50">Payment Status</span>
                <span className="font-bold text-emerald-300">Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_350px] gap-8">
        <div className="bg-white border border-slate-200 rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
          <div className="flex items-center justify-between mb-8 sm:mb-10">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-[#052E2B]">Konfirmasi Pembayaran</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
                Pastikan data pembayaran sesuai sebelum validasi dilakukan.
              </p>
            </div>

            <div className="hidden md:flex w-14 h-14 rounded-2xl bg-[#0B5D54]/5 items-center justify-center shrink-0">
              <BadgeCheck className="text-[#0B5D54]" size={28} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8 sm:mb-10">
            <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-[#FCFDFD] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#0B5D54]/10 flex items-center justify-center shrink-0">
                  <User size={18} className="text-[#0B5D54]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-slate-400 font-bold truncate">Nama Pemanen</p>
                  <h4 className="font-black text-[#052E2B] text-sm sm:text-lg truncate">{dataTransaksi.pemanen}</h4>
                </div>
              </div>
            </div>

            <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-[#FCFDFD] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#0B5D54]/10 flex items-center justify-center shrink-0">
                  <Trees size={18} className="text-[#0B5D54]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-slate-400 font-bold truncate">Lahan</p>
                  <h4 className="font-black text-[#052E2B] text-sm sm:text-lg truncate">{dataTransaksi.lahan}</h4>
                </div>
              </div>
            </div>

            <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-[#FCFDFD] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0">
                  <Wallet size={18} className="text-emerald-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-slate-400 font-bold truncate">Total Diterima</p>
                  <h4 className="font-black text-xl sm:text-2xl text-emerald-600 truncate">{dataTransaksi.totalUpah}</h4>
                </div>
              </div>
            </div>

            <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-[#FCFDFD] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-cyan-100 flex items-center justify-center shrink-0">
                  <Calendar size={18} className="text-cyan-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-slate-400 font-bold truncate">Tanggal</p>
                  <h4 className="font-black text-[#052E2B] text-sm sm:text-lg truncate">{dataTransaksi.tanggal}</h4>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Signature size={20} className="text-[#0B5D54]" />
              <div>
                <h4 className="font-black text-[#052E2B] text-sm sm:text-base">Tanda Tangan Digital</h4>
                <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5">Gunakan jari atau mouse untuk menandatangani.</p>
              </div>
            </div>

            <div className="relative">
              <canvas
                ref={canvasRef}
                width={900}
                height={260}
                className="w-full h-[240px] sm:h-[260px] rounded-[24px] sm:rounded-[30px] border-2 border-dashed border-slate-200 bg-[#FCFDFD] cursor-crosshair touch-none"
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
                    <div className="w-14 h-14 rounded-2xl bg-[#0B5D54]/5 flex items-center justify-center mx-auto mb-3">
                      <Signature size={24} className="text-[#0B5D54]" />
                    </div>
                    <p className="text-slate-400 font-semibold text-xs italic">Silakan tanda tangan di area ini</p>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={clearSignature}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-red-500 transition-colors cursor-pointer mt-1"
            >
              <RotateCcw size={14} />
              Ulangi Tanda Tangan
            </button>
          </div>

          {/* --- BLOK BARU: Upload Bukti Pembayaran --- */}
          <div className="space-y-4 mt-8 sm:mt-10">
            <div className="flex items-center gap-3">
              <Upload size={20} className="text-[#0B5D54]" />
              <div>
                <h4 className="font-black text-[#052E2B] text-sm sm:text-base">Bukti Pembayaran (Opsional)</h4>
                <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5">Unggah foto/screenshot bukti transfer sebagai lampiran tambahan.</p>
              </div>
            </div>

            {!buktiPreview ? (
              <label
                htmlFor="bukti-bayar-input"
                className="flex flex-col items-center justify-center gap-3 w-full h-[160px] sm:h-[180px] rounded-[24px] sm:rounded-[30px] border-2 border-dashed border-slate-200 bg-[#FCFDFD] cursor-pointer hover:border-[#0B5D54]/40 hover:bg-[#0B5D54]/5 transition-colors"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0B5D54]/5 flex items-center justify-center">
                  <ImagePlus size={24} className="text-[#0B5D54]" />
                </div>
                <div className="text-center">
                  <p className="text-slate-500 font-semibold text-xs">Klik untuk pilih gambar bukti pembayaran</p>
                  <p className="text-slate-400 text-[11px] mt-1">Format JPG, PNG, maks. beberapa MB</p>
                </div>
                <input
                  id="bukti-bayar-input"
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleBuktiChange}
                />
              </label>
            ) : (
              <div className="relative rounded-[24px] sm:rounded-[30px] border-2 border-slate-200 bg-[#FCFDFD] p-4 sm:p-5 flex items-center gap-4">
                <img
                  src={buktiPreview.url}
                  alt="Preview bukti pembayaran"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-slate-400 font-bold">File Terpilih</p>
                  <h4 className="font-bold text-[#052E2B] text-xs sm:text-sm truncate mt-1">{buktiPreview.name}</h4>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveBukti}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-red-500 transition-colors cursor-pointer shrink-0"
                >
                  <XCircle size={16} />
                  Hapus
                </button>
              </div>
            )}
          </div>

          {/* Tombol Aksi: Ditumpuk vertikal di HP, berjajar menyamping di layar besar */}
          <div className="flex flex-col-reverse md:flex-row gap-4 sm:gap-5 mt-8 sm:mt-10">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full md:w-auto h-[50px] sm:h-[58px] px-8 rounded-2xl border border-slate-200 bg-white text-slate-500 font-semibold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all cursor-pointer text-sm"
            >
              <X size={16} />
              Batal
            </button>

            <button
              disabled={isLoading}
              onClick={handleSaveValidation}
              className="group w-full md:flex-1 h-[50px] sm:h-[58px] rounded-2xl font-bold flex items-center justify-center gap-2 bg-gradient-to-r from-[#052E2B] via-[#0B5D54] to-[#12836F] text-white shadow-[0_15px_35px_rgba(11,93,84,0.22)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-sm shrink-0 md:shrink"
            >
              {isLoading ? (
                <>
                  <span className="loading loading-spinner loading-sm text-white" />
                  <span>Menyimpan Validasi...</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>Simpan Validasi</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-[24px] sm:rounded-[30px] p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
            <h3 className="text-base sm:text-lg font-black text-[#052E2B] mb-5 sm:mb-6">Informasi Validasi</h3>
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                <p className="leading-6 text-emerald-700">
                  Semua data validasi akan tersimpan secara otomatis ke sistem payroll SIPEKA.
                </p>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:py-3 border-b border-slate-100">
                <span className="text-slate-500">Metode Validasi</span>
                <span className="font-bold text-[#0B5D54]">Digital</span>
              </div>
              <div className="flex items-center justify-between py-2.5 sm:py-3 border-b border-slate-100">
                <span className="text-slate-500">Status Data</span>
                <span className="font-bold text-emerald-600">Aman</span>
              </div>
              <div className="flex items-center justify-between pt-2.5 sm:pt-3">
                <span className="text-slate-500">Sistem Sinkronisasi</span>
                <span className="font-bold text-cyan-600">Real-Time</span>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] sm:rounded-[30px] border border-[#0B5D54]/10 bg-[#0B5D54]/5 p-6 sm:p-7">
            <h3 className="text-base sm:text-lg font-black text-[#052E2B] mb-3">Keamanan Sistem</h3>
            <p className="text-xs leading-6 text-slate-600">
              Tanda tangan digital digunakan sebagai bukti penerimaan pembayaran resmi dan terenkripsi di dalam sistem SIPEKA.
            </p>
          </div>
        </div>
      </div>

      {/* --- POP-UP MODAL KUSTOM CANTIK --- */}
      {modalState.isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" 
            onClick={() => setModalState({ ...modalState, isOpen: false })}
          />
          
          <div className="relative bg-white w-full max-w-sm rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-200">
            {modalState.type === 'success' ? (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5 sm:mb-6 ring-8 ring-emerald-50/50">
                <Check size={28} className="text-emerald-600" />
              </div>
            ) : (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-50 flex items-center justify-center mb-5 sm:mb-6 ring-8 ring-red-50/50">
                <AlertCircle size={28} className="text-red-600" />
              </div>
            )}
            
            <h4 className="text-lg sm:text-xl font-black text-slate-800 mb-1.5">{modalState.title}</h4>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 sm:mb-8 leading-relaxed max-w-xs">{modalState.message}</p>
            
            <button 
              onClick={() => {
                setModalState({ ...modalState, isOpen: false });
                if (modalState.onConfirm) modalState.onConfirm();
              }}
              className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all duration-300 text-sm ${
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

export default Validasi;