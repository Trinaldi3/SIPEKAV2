import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Calendar,
  ChevronRight,
  FileText,
  Wallet,
  CheckCircle2,
  Clock3,
  TrendingUp,
} from 'lucide-react';

const History = () => {

  const [historyData] = useState([
    {
      id: 1,
      tanggal: "12 Mei 2026",
      nama: "Anto Wijaya",
      blok: "B-12",
      berat: "850 Kg",
      total: "Rp 425.000",
      status: "Terverifikasi"
    },
    {
      id: 2,
      tanggal: "11 Mei 2026",
      nama: "Budi Santoso",
      blok: "A-04",
      berat: "1.200 Kg",
      total: "Rp 600.000",
      status: "Terverifikasi"
    },
    {
      id: 3,
      tanggal: "10 Mei 2026",
      nama: "Slamet",
      blok: "C-09",
      berat: "700 Kg",
      total: "Rp 350.000",
      status: "Pending"
    },
    {
      id: 4,
      tanggal: "09 Mei 2026",
      nama: "Mulyono",
      blok: "B-10",
      berat: "950 Kg",
      total: "Rp 475.000",
      status: "Terverifikasi"
    },
  ]);

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="bg-white border border-slate-200 rounded-[32px] p-6 md:p-7 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B5D54]/5 border border-[#0B5D54]/10 mb-5">
              <Wallet size={15} className="text-[#0B5D54]" />

              <span className="text-xs font-bold tracking-wide text-[#0B5D54] uppercase">
                Riwayat Penggajian
              </span>
            </div>

            <h1 className="text-[32px] md:text-[42px] leading-tight font-black tracking-tight text-[#052E2B]">
              Rekapitulasi
              <span className="block text-[#0B5D54]">
                Premi & Penggajian
              </span>
            </h1>

            <p className="mt-4 text-[15px] text-slate-500 leading-7 max-w-2xl">
              Monitoring histori panen, total premi,
              serta status verifikasi penggajian pemanen secara real-time.
            </p>

          </div>

          {/* RIGHT */}
          <div className="flex flex-wrap items-center gap-4">

            <button
              className="
                h-[54px]
                px-5
                rounded-2xl
                border
                border-slate-200
                bg-white
                text-slate-600
                font-semibold
                flex
                items-center
                gap-2
                hover:bg-slate-50
                transition-all
              "
            >
              <Filter size={18} />
              Filter
            </button>

            <button
              className="
                h-[54px]
                px-6
                rounded-2xl
                bg-gradient-to-r
                from-[#052E2B]
                via-[#0B5D54]
                to-[#12836F]
                text-white
                text-[14px]
                font-semibold
                shadow-[0_15px_30px_rgba(11,93,84,0.22)]
                hover:-translate-y-0.5
                transition-all
                flex
                items-center
                gap-2
              "
            >
              <Download size={18} />
              Export Laporan
            </button>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* CARD 1 */}
        <div className="bg-gradient-to-br from-[#052E2B] to-[#0B5D54] rounded-[30px] p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.06)]">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-[11px] font-bold tracking-[0.18em] uppercase opacity-70">
                Total Premi
              </p>

              <h3 className="mt-4 text-[36px] leading-none font-black tracking-tight">
                Rp 1.8 Jt
              </h3>

              <p className="mt-3 text-sm opacity-70">
                Akumulasi minggu ini
              </p>

            </div>

            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
              <TrendingUp size={26} />
            </div>

          </div>

        </div>

        {/* CARD 2 */}
        <div className="bg-white border border-slate-200 rounded-[30px] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.05)]">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-slate-400">
                TERVERIFIKASI
              </p>

              <h3 className="mt-4 text-[36px] leading-none font-black tracking-tight text-[#052E2B]">
                24 Data
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                Sudah disetujui sistem
              </p>

            </div>

            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
              <CheckCircle2
                size={26}
                className="text-emerald-600"
              />
            </div>

          </div>

        </div>

        {/* CARD 3 */}
        <div className="bg-white border border-slate-200 rounded-[30px] p-6 shadow-[0_15px_40px_rgba(0,0,0,0.05)]">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-slate-400">
                PENDING
              </p>

              <h3 className="mt-4 text-[36px] leading-none font-black tracking-tight text-[#052E2B]">
                3 Data
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                Menunggu verifikasi
              </p>

            </div>

            <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
              <Clock3
                size={26}
                className="text-orange-500"
              />
            </div>

          </div>

        </div>

      </div>

      {/* SEARCH */}
      <div className="bg-white border border-slate-200 rounded-[30px] p-5 shadow-[0_10px_35px_rgba(0,0,0,0.04)]">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Cari nama pemanen atau kode blok..."
            className="
              w-full
              h-[58px]
              pl-14
              pr-4
              rounded-2xl
              border
              border-slate-200
              bg-[#F8FAFC]
              text-[14px]
              font-medium
              outline-none
              transition-all
              focus:border-[#0B5D54]
              focus:ring-4
              focus:ring-[#0B5D54]/10
            "
          />

        </div>

      </div>

      {/* LIST */}
      <div className="space-y-5">

        {historyData.map((data) => (
          <div
            key={data.id}
            className="
              bg-white
              rounded-[30px]
              border
              border-slate-200
              p-6
              shadow-[0_12px_35px_rgba(0,0,0,0.04)]
              hover:-translate-y-1
              transition-all
              group
            "
          >

            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">

              {/* LEFT */}
              <div className="flex items-start gap-5">

                <div className="w-16 h-16 rounded-2xl bg-[#0B5D54]/5 flex items-center justify-center flex-shrink-0">
                  <FileText
                    size={28}
                    className="text-[#0B5D54]"
                  />
                </div>

                <div>

                  <div className="flex flex-wrap items-center gap-3 mb-3">

                    <span className="px-3 py-2 rounded-full bg-[#B9FF66]/30 border border-[#B9FF66]/40 text-[11px] font-bold uppercase tracking-wide text-[#052E2B]">
                      Blok {data.blok}
                    </span>

                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Calendar size={14} />
                      {data.tanggal}
                    </div>

                  </div>

                  <h3 className="text-[24px] font-black tracking-tight text-[#052E2B]">
                    {data.nama}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Hasil panen {data.berat}
                  </p>

                </div>

              </div>

              {/* RIGHT */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                <div className="sm:text-right">

                  <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-slate-400">
                    Total Premi
                  </p>

                  <h4 className="mt-2 text-[28px] font-black tracking-tight text-[#052E2B]">
                    {data.total}
                  </h4>

                </div>

                <div className="flex items-center gap-4">

                  <span
                    className={`
                      px-4
                      py-2
                      rounded-2xl
                      text-[11px]
                      font-bold
                      uppercase
                      tracking-wide
                      ${
                        data.status === "Terverifikasi"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-orange-50 text-orange-600 border border-orange-100"
                      }
                    `}
                  >
                    {data.status}
                  </span>

                  <button
                    className="
                      w-12
                      h-12
                      rounded-2xl
                      border
                      border-slate-200
                      flex
                      items-center
                      justify-center
                      text-slate-400
                      hover:bg-[#0B5D54]
                      hover:text-white
                      transition-all
                    "
                  >
                    <ChevronRight size={20} />
                  </button>

                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      {/* INFO */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-[30px] p-6">

        <div className="flex items-start gap-4">

          <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center flex-shrink-0">
            <Calendar
              size={26}
              className="text-blue-600"
            />
          </div>

          <div>

            <h4 className="text-lg font-bold text-blue-900">
              Sinkronisasi Data Sistem
            </h4>

            <p className="mt-2 text-sm leading-7 text-blue-700">
              Menampilkan data yang telah tersinkronisasi dengan server SIPEKA.
              Data yang diinput saat offline akan otomatis diperbarui
              ketika perangkat kembali terhubung ke internet.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default History;