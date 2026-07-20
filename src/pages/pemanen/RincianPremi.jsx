import React, { useState, useEffect } from 'react';
import { 
  Wallet, ArrowLeft, Calendar, 
  PackageSearch, HelpCircle, ArrowUpCircle,
  ChevronLeft, ChevronRight, // Ditambahkan untuk pagination
  Signature, Image as ImageIcon, BadgeCheck, // BARU: untuk tampilan tanda tangan & bukti bayar
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

// BARU: base URL untuk file yang tersimpan di storage Laravel (signature & bukti bayar)
const STORAGE_BASE_URL = 'http://127.0.0.1:8000/storage/';

const RincianPremi = () => {
  const navigate = useNavigate();
  const { id_pemanen } = useParams(); // Ambil ID dari URL
  const [dataPanen, setDataPanen] = useState([]);
  const [loading, setLoading] = useState(true);

  // State baru untuk pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Jumlah data per halaman

  useEffect(() => {
    const fetchData = async () => {
      // Proteksi mutlak: Mencegah request API jika id_pemanen null, undefined, atau string 'null'
      if (!id_pemanen || id_pemanen === 'null' || id_pemanen === 'undefined') {
        setDataPanen([]);
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/panen/pemanen/${id_pemanen}`);
        setDataPanen(res.data.data || []);
      } catch (err) {
        console.error("Gagal memuat rincian premi:", err);
        setDataPanen([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [id_pemanen]);

  const hitungUpah = (berat, denda, lahan) => {
    const hargaBase = 500;
    const koefisien = lahan === 'Sulit' ? 1.2 : 1.0;
    return (parseFloat(berat) * hargaBase * koefisien) - parseFloat(denda);
  };

  const totalBersih = dataPanen.reduce((acc, curr) => acc + hitungUpah(curr.berat_buah, curr.denda_grading, curr.kategori_lahan), 0);

  // Logic Hitung Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = dataPanen.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(dataPanen.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Scroll ke atas list saat ganti halaman (opsional, nyaman untuk UX)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // TAMPILAN KETIKA LOADING BERLANGSUNG
  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-[#0B5D54]/20 border-t-[#0B5D54] animate-spin" />
        </div>
        <p className="text-sm font-bold tracking-widest text-[#052E2B] animate-pulse">MEMUAT RINCIAN PREMI...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-500 px-4 sm:px-6 lg:px-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white border border-slate-200 p-5 sm:p-6 rounded-[28px] sm:rounded-[32px] shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 shadow-sm hover:bg-[#0B5D54] hover:text-white transition-all duration-300 shrink-0">
            <ArrowLeft size={22} />
          </button>
          <div>
            <h1 className="text-[28px] sm:text-[32px] md:text-[40px] font-black tracking-tight text-[#052E2B] leading-tight">
              Rincian Premi <span className="block text-[#0B5D54] mt-0.5 sm:mt-0">Pemanen</span>
            </h1>
          </div>
        </div>

        {/* CARD TOTAL PENDAPATAN */}
        <div className="bg-gradient-to-br from-[#052E2B] to-[#0B5D54] rounded-[24px] sm:rounded-[28px] px-6 sm:px-8 py-5 sm:py-6 shadow-xl shadow-[#0B5D54]/10 flex items-center justify-between w-full md:w-auto md:min-w-[280px] gap-4">
           <div>
            <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-300">Total Pendapatan</p>
            <h3 className="mt-1 text-2xl sm:text-3xl font-black text-[#B9FF66]">Rp {totalBersih.toLocaleString('id-ID')}</h3>
           </div>
           <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-[#B9FF66] shrink-0">
             <ArrowUpCircle size={26} />
           </div>
        </div>
      </div>

      {/* LIST AKTIVITAS / KONDISI KOSONG */}
      {dataPanen.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 sm:p-12 bg-white border-2 border-dashed border-slate-200 rounded-[28px] sm:rounded-[32px] text-center min-h-[350px] sm:min-h-[400px]">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 mb-5 sm:mb-6 border border-slate-100">
            <PackageSearch size={36} />
          </div>
          <h3 className="text-lg sm:text-xl font-black text-slate-700 mb-1.5 sm:mb-2">Belum Ada Data Panen</h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed">
            Pemanen ini belum memiliki riwayat pemasukan premi yang tercatat di dalam sistem database ataupun akun baru yang belum terekam.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Grid Cards (Menggunakan currentItems hasil slice) */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 sm:gap-6">
            {currentItems.map((item, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-[24px] sm:rounded-[32px] p-5 sm:p-7 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#0B5D54]/5 text-[#0B5D54]">
                      <Calendar size={12} /> {item.tanggal_panen}
                    </span>
                    <h4 className="mt-4 text-2xl sm:text-3xl font-black text-[#052E2B]">
                      Rp {hitungUpah(item.berat_buah, item.denda_grading, item.kategori_lahan).toLocaleString('id-ID')}
                    </h4>
                  </div>
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#0B5D54]/5 flex items-center justify-center text-[#0B5D54] shrink-0"><Wallet size={20} /></div>
                </div>

                {/* Grid rincian item panen */}
                <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl sm:rounded-2xl text-center border border-slate-100 min-w-0">
                    <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5 sm:mb-1">Berat</p>
                    <p className="font-extrabold text-xs sm:text-sm text-slate-700 truncate">{item.berat_buah} Kg</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-xl sm:rounded-2xl text-center border border-orange-100 min-w-0">
                    <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-orange-400 mb-0.5 sm:mb-1">Lahan</p>
                    <p className="font-extrabold text-xs sm:text-sm text-orange-600 truncate">{item.kategori_lahan}</p>
                  </div>
                  <div className="p-3 bg-red-50 rounded-xl sm:rounded-2xl text-center border border-red-100 min-w-0">
                    <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-red-400 mb-0.5 sm:mb-1">Denda</p>
                    <p className="font-extrabold text-xs sm:text-sm text-red-600 truncate">Rp {parseFloat(item.denda_grading).toLocaleString('id-ID')}</p>
                  </div>
                </div>

                {/* --- BLOK: Bukti Validasi (Tanda Tangan & Bukti Bayar) --- */}
                {item.gaji && (item.gaji.tanda_tangan || item.gaji.bukti_pembayaran) && (
                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <div className="flex items-center gap-2 mb-3">
                      <BadgeCheck size={15} className="text-emerald-500" />
                      <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Bukti Validasi</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {item.gaji.tanda_tangan && (
                        <a
                          href={`${STORAGE_BASE_URL}${item.gaji.tanda_tangan}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-xl sm:rounded-2xl border border-slate-100 overflow-hidden bg-white hover:border-slate-300 transition-colors"
                        >
                          <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-50 border-b border-slate-100">
                            <Signature size={12} className="text-[#0B5D54]" />
                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Tanda Tangan</span>
                          </div>
                          <img
                            src={`${STORAGE_BASE_URL}${item.gaji.tanda_tangan}`}
                            alt="Tanda tangan validasi"
                            className="w-full h-20 sm:h-24 object-contain p-2 bg-white"
                          />
                        </a>
                      )}

                      {item.gaji.bukti_pembayaran && (
                        <a
                          href={`${STORAGE_BASE_URL}${item.gaji.bukti_pembayaran}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-xl sm:rounded-2xl border border-slate-100 overflow-hidden bg-white hover:border-slate-300 transition-colors"
                        >
                          <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-50 border-b border-slate-100">
                            <ImageIcon size={12} className="text-[#0B5D54]" />
                            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Bukti Bayar</span>
                          </div>
                          <img
                            src={`${STORAGE_BASE_URL}${item.gaji.bukti_pembayaran}`}
                            alt="Bukti pembayaran"
                            className="w-full h-20 sm:h-24 object-cover"
                          />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* UI CONTROLLER PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between bg-white border border-slate-200 px-5 py-4 rounded-[20px] sm:rounded-[24px] shadow-sm">
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                Menampilkan <span className="font-bold text-slate-700">{indexOfFirstItem + 1}</span> - <span className="font-bold text-slate-700">{Math.min(indexOfLastItem, dataPanen.length)}</span> dari <span className="font-bold text-slate-700">{dataPanen.length}</span> data
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all duration-200"
                >
                  <ChevronLeft size={18} />
                </button>
                
                {/* Info Nomor Halaman Aktual */}
                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-9 h-9 text-xs font-bold rounded-xl transition-all duration-200 ${
                          currentPage === pageNum
                            ? 'bg-[#0B5D54] text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all duration-200"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FOOTER INFORMASI */}
      <div className="rounded-[20px] sm:rounded-[24px] border border-slate-100 bg-slate-50/70 backdrop-blur-sm p-5 sm:p-6 flex items-start gap-4 text-slate-600 max-w-2xl">
        <div className="text-slate-400 mt-0.5 shrink-0">
          <HelpCircle size={20} />
        </div>
        <div className="space-y-1.5 text-[11px] sm:text-xs leading-relaxed">
          <p className="font-bold text-slate-800">Catatan Formula Premi:</p>
          <p>• Perhitungan upah dasar dikalikan tarif standar per kilogram.</p>
          <p>• Kategori lahan sulit dikenakan koefisien pengali penyesuaian (1.2x).</p>
          <p>• Nilai akumulasi akan secara otomatis terpotong nominal denda secara langsung.</p>
        </div>
      </div>
    </div>
  );
};

export default RincianPremi;