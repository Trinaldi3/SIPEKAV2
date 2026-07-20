import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, Users, Wallet, Search } from 'lucide-react';

const Dashboard = () => {
  const [pemanenData, setPemanenData] = useState([]);
  const [panenData, setPanenData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // LOGIKA PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4; // Menampilkan 4 card per halaman 

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [resPemanen, resPanen] = await Promise.all([
        axios.get('http://127.0.0.1:8000/api/pemanen'),
        axios.get('http://127.0.0.1:8000/api/panen')
      ]);
      setPemanenData(resPemanen.data.data || []);
      setPanenData(resPanen.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setLoading(false);
    }
  };

  const hitungUpah = (berat, denda, lahan) => {
    const hargaBase = 500;
    const koefisien = lahan === 'Sulit' ? 1.2 : 1.0;
    const total = (parseFloat(berat || 0) * hargaBase * koefisien) - parseFloat(denda || 0);
    return total > 0 ? total : 0;
  };

  // Filter data berdasarkan pencarian
  const filteredPanen = panenData.filter((panen) => {
    const nama = panen.pemanen?.nama_pemanen?.toString().toLowerCase() || '';
    const lahan = panen.kategori_lahan?.toString().toLowerCase() || '';
    const term = searchTerm.toLowerCase();
    return nama.includes(term) || lahan.includes(term);
  });

  // Reset ke halaman 1 jika user mengetik pencarian baru
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Potong data berdasarkan halaman aktif (Pagination Logic)
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPanen = filteredPanen.slice(indexOfFirstItem, indexOfLastItem);

  // Hitung Total Halaman
  const totalPages = Math.ceil(filteredPanen.length / itemsPerPage);

  const totalPremiDibayarkan = panenData
    .filter(p => p.status_bayar == 1)
    .reduce((acc, curr) => acc + hitungUpah(curr.berat_buah, curr.denda_grading, curr.kategori_lahan), 0);

  const stats = [
    { label: "TOTAL PANEN", value: `${panenData.length} Data`, desc: "Total input hari ini", icon: TrendingUp, color: "from-[#052E2B] to-[#0B5D54]", text: "text-white", iconBg: "bg-white/10" },
    { label: "PEMANEN AKTIF", value: loading ? "..." : `${pemanenData.length} Orang`, desc: "Terdaftar di sistem", icon: Users, color: "from-white to-white", text: "text-[#052E2B]", iconBg: "bg-[#0B5D54]/10" },
    { label: "TOTAL PREMI DIBAYAR", value: `Rp ${totalPremiDibayarkan.toLocaleString('id-ID')}`, desc: "Total premi terbayar", icon: Wallet, color: "from-[#B9FF66] to-[#D4FF9D]", text: "text-[#052E2B]", iconBg: "bg-black/10" },
  ];

  return (
    <div className="space-y-8 px-4 sm:px-6 lg:px-8">
      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div key={index} className={`relative overflow-hidden rounded-[30px] p-6 bg-gradient-to-br ${item.color} border border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.06)]`}>
            <div className="flex items-start justify-between">
              <div>
                <p className={`text-[11px] font-bold tracking-[0.18em] uppercase opacity-70 ${item.text}`}>{item.label}</p>
                {/* Responsive text size agar di hp tulisan panjang tidak anjlok */}
                <h3 className={`mt-4 text-[32px] sm:text-[38px] leading-none font-black tracking-tight ${item.text}`}>{item.value}</h3>
              </div>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
                <item.icon size={26} className={item.text} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MONITORING BLOK */}
      <div className="space-y-6">
        {/* Diubah menjadi flex-col di mobile dan flex-row di layar agak besar (sm) agar tatanan tetap rapi */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-[24px] sm:text-[28px] font-black tracking-tight text-[#052E2B]">Monitoring Blok Aktif</h2>
            <div className="flex items-center bg-white border border-slate-200 rounded-full px-4 py-2 shadow-sm w-full sm:w-auto max-w-xs sm:max-w-none">
                <Search size={18} className="text-slate-400 mr-2 shrink-0" />
                <input 
                    type="text" 
                    placeholder="Cari nama atau lahan..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="outline-none text-sm text-[#052E2B] placeholder:text-slate-400 w-full"
                />
            </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {currentPanen.length > 0 ? (
            currentPanen.map((panen) => (
              <div key={panen.id_panen} className="bg-white rounded-[32px] border border-slate-200 p-6 sm:p-7 shadow-sm transition-all hover:shadow-md">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:items-start">
                  <div>
                    <h3 className="text-[18px] sm:text-[20px] font-black text-[#052E2B]">Lahan: {panen.kategori_lahan}</h3>
                    <p className="text-[13px] sm:text-sm font-semibold text-[#0B5D54] mt-0.5">Pemanen: {panen.pemanen?.nama_pemanen || 'Data Tidak Ditemukan'}</p>
                    <p className="text-xs text-slate-400 mt-1">Tanggal: {panen.tanggal_panen}</p>
                  </div>
                  <button 
                    onClick={() => {
                      if (panen.status_bayar == 0) {
                        window.location.href = `/validasi/${panen.id_panen}`;
                      }
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase transition-all shrink-0 self-start ${
                      panen.status_bayar == 1 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-red-100 text-red-600 cursor-pointer hover:opacity-85'
                    }`}
                  >
                    {panen.status_bayar == 1 ? 'Dibayarkan' : 'Validasi Gaji'}
                  </button>
                </div>
                
                {/* Menggunakan grid-cols-3 agar pas dan rapi di layar ponsel maupun desktop */}
                <div className="mt-6 grid grid-cols-3 gap-2 text-sm bg-slate-50 p-3.5 sm:p-4 rounded-2xl">
                    <div className="flex flex-col items-center sm:items-start justify-center text-center sm:text-left">
                      <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Berat</span>
                      <span className="font-bold text-black text-xs sm:text-sm mt-0.5">{panen.berat_buah} Kg</span>
                    </div>
                    <div className="flex flex-col items-center justify-center text-center">
                      <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Denda</span>
                      <span className="font-bold text-red-500 text-xs sm:text-sm mt-0.5">Rp {parseFloat(panen.denda_grading || 0).toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex flex-col items-end justify-center text-right">
                      <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Premi</span>
                      <span className="font-black text-[#052E2B] text-xs sm:text-sm mt-0.5">Rp {hitungUpah(panen.berat_buah, panen.denda_grading, panen.kategori_lahan).toLocaleString('id-ID')}</span>
                    </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-slate-400 p-4 col-span-full text-center">Tidak ada hasil yang ditemukan.</p>
          )}
        </div>

        {/* KOMPONEN DAISY UI PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center pt-4 overflow-x-auto w-full">
            <div className="join shadow-sm border border-slate-200 rounded-full p-1.5 bg-white gap-1 flex flex-wrap justify-center max-w-full">
              {/* Tombol Previous */}
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="join-item btn btn-sm rounded-full bg-transparent border-none text-slate-600 hover:bg-slate-100 disabled:opacity-30 min-h-0 h-9 w-9 px-0"
              >
                «
              </button>

              {/* Tombol Nomor Halaman Dinamis */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                <button
                  key={number}
                  onClick={() => setCurrentPage(number)}
                  className={`join-item btn btn-sm border-none rounded-full min-h-0 h-9 w-9 px-0 ${
                    currentPage === number 
                      ? 'bg-[#0B5D54] text-white hover:bg-[#052E2B]' 
                      : 'bg-transparent text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {number}
                </button>
              ))}

              {/* Tombol Next */}
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="join-item btn btn-sm rounded-full bg-transparent border-none text-slate-600 hover:bg-slate-100 disabled:opacity-30 min-h-0 h-9 w-9 px-0"
              >
                »
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;