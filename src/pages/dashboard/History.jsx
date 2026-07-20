import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import {
  Download, ChevronRight, FileText, Wallet,
  ChevronLeft // Ditambahkan untuk navigasi page-back
} from 'lucide-react';

const History = () => {
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  // State baru untuk penanganan pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Mengeset limit tampilan per halaman

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/panen');
        setHistoryData(response.data.data);
        setLoading(false);
      } catch (error) {
        console.error("Gagal mengambil history:", error);
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const hitungUpah = (berat, denda, lahan) => {
    const hargaBase = 500;
    const koefisien = lahan === 'Sulit' ? 1.2 : 1.0;
    const total = (parseFloat(berat) || 0) * hargaBase * koefisien - (parseFloat(denda) || 0);
    return total > 0 ? total : 0;
  };

  // FILTER: Hanya menampilkan data yang status_bayar-nya 1 (Dibayarkan)
  const paidHistory = historyData.filter(data => data.status_bayar == 1);

  // LOGIKAH HITUNG PAGINATION (Diproses dari hasil data yang sudah difilter paidHistory)
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = paidHistory.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(paidHistory.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Otomatis scroll ke atas list saat ganti page
  };

  // ================== FITUR EXPORT LAPORAN KE EXCEL ==================
  const handleExportLaporan = () => {
    if (paidHistory.length === 0) {
      alert('Belum ada data riwayat yang bisa diexport.');
      return;
    }

    setIsExporting(true);

    try {
      // 1. Susun data mentah menjadi format tabel yang rapi
      const rows = paidHistory.map((data, index) => {
        const totalPremi = hitungUpah(data.berat_buah, data.denda_grading, data.kategori_lahan);
        return {
          'No': index + 1,
          'Nama Pemanen': data.pemanen?.nama_pemanen || 'N/A',
          'Tanggal Panen': data.tanggal_panen,
          'Kategori Lahan': data.kategori_lahan,
          'Berat Buah (Kg)': parseFloat(data.berat_buah) || 0,
          'Denda Grading (Rp)': parseFloat(data.denda_grading) || 0,
          'Total Premi (Rp)': totalPremi,
          'Status': 'Dibayarkan',
        };
      });

      // 2. Hitung baris total di paling bawah
      const totalKeseluruhan = paidHistory.reduce(
        (acc, data) => acc + hitungUpah(data.berat_buah, data.denda_grading, data.kategori_lahan),
        0
      );
      rows.push({
        'No': '',
        'Nama Pemanen': '',
        'Tanggal Panen': '',
        'Kategori Lahan': '',
        'Berat Buah (Kg)': '',
        'Denda Grading (Rp)': 'TOTAL',
        'Total Premi (Rp)': totalKeseluruhan,
        'Status': '',
      });

      // 3. Buat worksheet dari data
      const worksheet = XLSX.utils.json_to_sheet(rows);

      // 4. Atur lebar kolom supaya rapi dan enak dibaca
      worksheet['!cols'] = [
        { wch: 5 },  // No
        { wch: 25 }, // Nama Pemanen
        { wch: 15 }, // Tanggal Panen
        { wch: 15 }, // Kategori Lahan
        { wch: 16 }, // Berat Buah
        { wch: 18 }, // Denda Grading
        { wch: 18 }, // Total Premi
        { wch: 14 }, // Status
      ];

      // 5. Buat workbook dan tempelkan worksheet
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Rekap Premi');

      // 6. Generate nama file otomatis berdasarkan tanggal export
      const today = new Date();
      const tanggalFile = today.toISOString().slice(0, 10); // YYYY-MM-DD
      const fileName = `Laporan_Rekap_Premi_${tanggalFile}.xlsx`;

      // 7. Trigger download ke browser
      XLSX.writeFile(workbook, fileName);
    } catch (error) {
      console.error('Gagal export laporan:', error);
      alert('Terjadi kesalahan saat membuat file laporan.');
    } finally {
      setIsExporting(false);
    }
  };
  // ======================================================================

  return (
    <div className="space-y-8 px-2 sm:px-0">
      {/* HEADER (Responsif: bertumpuk di HP, berjajar di layar agak besar) */}
      <div className="bg-white border border-slate-200 rounded-[32px] p-6 sm:p-7 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#0B5D54]/5 border border-[#0B5D54]/10 mb-4 sm:mb-5">
              <Wallet size={15} className="text-[#0B5D54]" />
              <span className="text-[10px] sm:text-xs font-bold text-[#0B5D54] uppercase tracking-wider">Riwayat Penggajian (Dibayarkan)</span>
            </div>
            <h1 className="text-[32px] sm:text-[42px] font-black text-[#052E2B] leading-tight">Rekapitulasi Premi</h1>
          </div>
          <button
            onClick={handleExportLaporan}
            disabled={isExporting || loading || paidHistory.length === 0}
            className="h-[48px] sm:h-[54px] px-6 rounded-2xl bg-[#0B5D54] text-white font-semibold flex items-center gap-2 text-sm shrink-0 w-full sm:w-auto justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#052E2B] transition-colors"
          >
            <Download size={18} /> {isExporting ? 'Menyiapkan...' : 'Export Laporan'}
          </button>
        </div>
      </div>

      {/* LIST DATA */}
      <div className="space-y-5">
        {loading ? (
          <p className="text-center text-slate-400 py-8 text-sm font-medium animate-pulse">Memuat data riwayat...</p>
        ) : paidHistory.length > 0 ? (
          <>
            {/* Hanya memetakan data item halaman aktif (currentItems) */}
            {currentItems.map((data) => (
              <div key={data.id_panen} className="bg-white rounded-[30px] border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all">
                {/* Blok data diubah menjadi tumpukan vertikal pada layar kecil dan row pada desktop besar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  
                  {/* Sisi Kiri: Ikon & Identitas Pemanen */}
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0B5D54]/5 flex items-center justify-center shrink-0">
                      <FileText size={24} className="text-[#0B5D54]" />
                    </div>
                    <div className="min-w-0">
                      <span className="px-3 py-0.5 rounded-full bg-[#B9FF66]/20 text-[9px] font-extrabold uppercase text-[#052E2B] tracking-wider">
                        Blok {data.kategori_lahan}
                      </span>
                      <h3 className="text-[17px] sm:text-[20px] font-black mt-2 text-slate-800 truncate">
                        {data.pemanen?.nama_pemanen || "N/A"}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Tanggal: {data.tanggal_panen}</p>
                    </div>
                  </div>

                  {/* Sisi Kanan: Total Premi, Label Status, dan Tombol Navigasi */}
                  <div className="flex items-center justify-between md:justify-end gap-6 border-t border-slate-50 pt-4 md:border-t-0 md:pt-0">
                    <div className="text-left md:text-right">
                      <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Total Premi</p>
                      <h4 className="text-[18px] sm:text-[20px] font-black text-[#052E2B] mt-0.5">
                        Rp {hitungUpah(data.berat_buah, data.denda_grading, data.kategori_lahan).toLocaleString('id-ID')}
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="px-3 py-1.5 rounded-xl text-[9px] font-bold uppercase bg-emerald-50 text-emerald-600 border border-emerald-100 tracking-wide">
                        Dibayarkan
                      </span>
                      <button className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border border-slate-200 flex items-center justify-center hover:bg-[#0B5D54] hover:text-white transition-all text-slate-500">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))}

            {/* NAVIGATOR PAGINATION (Hanya muncul jika halaman lebih dari 1) */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between bg-white border border-slate-200 px-6 py-4 rounded-[24px] shadow-sm">
                <span className="text-xs sm:text-sm font-medium text-slate-500">
                  Menampilkan <span className="font-bold text-slate-700">{indexOfFirstItem + 1}</span> - <span className="font-bold text-slate-700">{Math.min(indexOfLastItem, paidHistory.length)}</span> dari <span className="font-bold text-slate-700">{paidHistory.length}</span> riwayat
                </span>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-all duration-200"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  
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
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 rounded-[32px] text-center min-h-[300px]">
             <p className="text-center text-sm text-slate-500 font-medium">Belum ada riwayat gaji yang dibayarkan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
