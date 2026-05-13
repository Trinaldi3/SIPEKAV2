import React from 'react';
import { 
  Wallet,
  ArrowLeft,
  Info,
  Scale,
  Mountain,
  AlertTriangle,
  Calendar,
  TrendingUp,
  ChevronRight,
  BadgeDollarSign,
  CircleDollarSign,
  ShieldCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RincianPremi = () => {
  const navigate = useNavigate();

  const detailGaji = {
    nama: "Anto Wijaya",
    periode: "Mei 2026",
    totalBersih: "Rp 3.450.000",
    status: "Siap Diambil",
    rincianHarian: [
      {
        tgl: "12 Mei 2026",
        berat: "850 Kg",
        lahan: "Datar",
        koefisien: "1.0",
        denda: "0",
        total: "Rp 425.000"
      },
      {
        tgl: "11 Mei 2026",
        berat: "1.200 Kg",
        lahan: "Sulit",
        koefisien: "1.2",
        denda: "2",
        total: "Rp 710.000"
      },
      {
        tgl: "10 Mei 2026",
        berat: "980 Kg",
        lahan: "Datar",
        koefisien: "1.0",
        denda: "1",
        total: "Rp 480.000"
      }
    ]
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        <div className="flex items-center gap-4">
          
          <button
            onClick={() => navigate(-1)}
            className="
              w-14
              h-14
              rounded-2xl
              border
              border-slate-200
              bg-white
              flex
              items-center
              justify-center
              text-slate-500
              shadow-sm
              hover:bg-[#0B5D54]
              hover:text-white
              transition-all
            "
          >
            <ArrowLeft size={22} />
          </button>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B5D54]/5 border border-[#0B5D54]/10 mb-3">
              <BadgeDollarSign size={14} className="text-[#0B5D54]" />

              <span className="text-[11px] font-bold tracking-wide text-[#0B5D54] uppercase">
                Transparansi Premi
              </span>
            </div>

            <h1 className="text-[32px] md:text-[40px] font-black tracking-tight text-[#052E2B] leading-tight">
              Rincian Premi
              <span className="block text-[#0B5D54]">
                {detailGaji.nama}
              </span>
            </h1>

            <p className="mt-3 text-sm text-slate-500 font-medium">
              Monitoring detail penghasilan panen secara real-time
            </p>
          </div>
        </div>

        {/* STATUS */}
        <div className="bg-white border border-slate-200 rounded-[28px] px-6 py-5 shadow-sm min-w-[280px]">
          
          <div className="flex items-center justify-between">
            
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Periode
              </p>

              <h3 className="mt-1 text-xl font-black text-[#052E2B]">
                {detailGaji.periode}
              </h3>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
              <Wallet size={24} className="text-emerald-600" />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <ShieldCheck size={16} />
            <span>{detailGaji.status}</span>
          </div>
        </div>

      </div>

      {/* TOP CARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* TOTAL */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#052E2B] via-[#0B5D54] to-[#12836F] p-8 md:p-10 text-white shadow-[0_25px_60px_rgba(11,93,84,0.22)]">
          
          <div className="absolute top-[-80px] right-[-80px] w-[240px] h-[240px] bg-white/10 rounded-full blur-2xl" />

          <div className="relative z-10">
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md">
              <CircleDollarSign size={15} className="text-[#B9FF66]" />

              <span className="text-xs font-bold tracking-wide uppercase text-white/80">
                Total Penghasilan
              </span>
            </div>

            <h2 className="mt-7 text-[48px] md:text-[62px] leading-none font-black tracking-tight">
              {detailGaji.totalBersih}
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/70">
              Total premi bersih dihitung berdasarkan berat panen,
              kondisi lahan, koefisien, serta potongan grading buah.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              
              <div className="px-5 py-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold">
                  Status
                </p>

                <h4 className="mt-1 font-black text-[#B9FF66]">
                  {detailGaji.status}
                </h4>
              </div>

              <div className="px-5 py-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold">
                  Periode
                </p>

                <h4 className="mt-1 font-black">
                  {detailGaji.periode}
                </h4>
              </div>

            </div>
          </div>
        </div>

        {/* INFO */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-7 shadow-sm flex flex-col">
          
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6">
            <Info size={24} className="text-blue-600" />
          </div>

          <h3 className="text-xl font-black text-[#052E2B] leading-tight">
            Sistem Transparansi Premi
          </h3>

          <p className="mt-4 text-sm leading-7 text-slate-500">
            Semua rincian premi ditampilkan secara transparan
            berdasarkan hasil validasi mandor dan data panen aktual.
          </p>

          <div className="mt-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
            <div className="flex items-center gap-2 text-emerald-700 mb-2">
              <TrendingUp size={16} />
              <span className="text-xs font-black uppercase tracking-wide">
                Sinkronisasi Aktif
              </span>
            </div>

            <p className="text-[12px] leading-6 text-emerald-700 font-medium">
              Data penghasilan sudah tersinkronisasi dengan sistem SIPEKA.
            </p>
          </div>

        </div>

      </div>

      {/* RIWAYAT */}
      <div className="space-y-5">

        <div className="flex items-center justify-between">
          
          <div>
            <h3 className="text-2xl font-black text-[#052E2B]">
              Aktivitas Panen
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Detail penghasilan harian pemanen
            </p>
          </div>

          <button className="hidden md:flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-200 bg-white text-sm font-bold text-[#0B5D54] hover:bg-[#0B5D54] hover:text-white transition-all">
            Lihat Semua
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {detailGaji.rincianHarian.map((item, index) => (
            <div
              key={index}
              className="
                group
                bg-white
                border
                border-slate-200
                rounded-[32px]
                p-7
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              {/* TOP */}
              <div className="flex items-start justify-between gap-4">

                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B5D54]/5 border border-[#0B5D54]/10 mb-4">
                    <Calendar size={13} className="text-[#0B5D54]" />

                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#0B5D54]">
                      {item.tgl}
                    </span>
                  </div>

                  <h4 className="text-[26px] font-black tracking-tight text-[#052E2B]">
                    {item.total}
                  </h4>

                  <p className="mt-2 text-sm text-slate-500 font-medium">
                    Hasil panen dan premi harian
                  </p>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-[#0B5D54]/5 flex items-center justify-center text-[#0B5D54]">
                  <Wallet size={24} />
                </div>

              </div>

              {/* DETAIL */}
              <div className="mt-7 grid grid-cols-3 gap-4">

                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 flex flex-col items-center text-center">
                  <Scale size={18} className="text-slate-400 mb-2" />

                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                    Berat
                  </span>

                  <h5 className="mt-1 text-sm font-black text-[#052E2B]">
                    {item.berat}
                  </h5>
                </div>

                <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4 flex flex-col items-center text-center">
                  <Mountain size={18} className="text-orange-500 mb-2" />

                  <span className="text-[10px] uppercase tracking-wider font-bold text-orange-400">
                    Lahan
                  </span>

                  <h5 className="mt-1 text-sm font-black text-orange-600">
                    {item.lahan}
                  </h5>
                </div>

                <div className="rounded-2xl border border-red-100 bg-red-50 p-4 flex flex-col items-center text-center">
                  <AlertTriangle size={18} className="text-red-500 mb-2" />

                  <span className="text-[10px] uppercase tracking-wider font-bold text-red-400">
                    Denda
                  </span>

                  <h5 className="mt-1 text-sm font-black text-red-600">
                    {item.denda}
                  </h5>
                </div>

              </div>

              {/* FOOTER */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">

                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                    Koefisien
                  </p>

                  <h5 className="mt-1 text-sm font-black text-[#0B5D54]">
                    {item.koefisien}
                  </h5>
                </div>

                <button className="flex items-center gap-2 text-sm font-bold text-[#0B5D54] group-hover:translate-x-1 transition-all">
                  Detail
                  <ChevronRight size={16} />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default RincianPremi;