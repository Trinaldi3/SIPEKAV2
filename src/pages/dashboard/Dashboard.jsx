import React from 'react';
import {
  TrendingUp,
  Users,
  MapPin,
  ArrowUpRight,
  Plus,
  Search,
  Bell,
  LayoutDashboard,
  Activity,
  Wallet,
  ChevronRight,
} from 'lucide-react';

const Dashboard = () => {

  const stats = [
    {
      label: "TOTAL PANEN",
      value: "12.4 Ton",
      desc: "Produksi hari ini",
      icon: TrendingUp,
      color: "from-[#052E2B] to-[#0B5D54]",
      text: "text-white",
      iconBg: "bg-white/10",
    },
    {
      label: "PEMANEN AKTIF",
      value: "24 Orang",
      desc: "Sedang bekerja",
      icon: Users,
      color: "from-white to-white",
      text: "text-[#052E2B]",
      iconBg: "bg-[#0B5D54]/10",
    },
    {
      label: "TOTAL PREMI",
      value: "Rp 8.2 Jt",
      desc: "Akumulasi minggu ini",
      icon: Wallet,
      color: "from-[#B9FF66] to-[#D4FF9D]",
      text: "text-[#052E2B]",
      iconBg: "bg-black/10",
    },
  ];

  const activeBlocks = [
    {
      id: 1,
      title: "Panen Blok A-12",
      subtitle: "Rayon Barat",
      target: "2.000 Kg",
      current: "1.250 Kg",
      progress: 62,
      workers: "8 Pemanen",
    },
    {
      id: 2,
      title: "Panen Blok C-08",
      subtitle: "Rayon Timur",
      target: "1.500 Kg",
      current: "1.180 Kg",
      progress: 80,
      workers: "6 Pemanen",
    }
  ];

  return (
    <div className="space-y-8">

      {/* TOP HEADER */}
      <div className="bg-white border border-slate-200 rounded-[32px] p-6 md:p-7 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">

          {/* LEFT */}
          <div className="flex-1">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B5D54]/5 border border-[#0B5D54]/10 mb-5">
              <Activity size={15} className="text-[#0B5D54]" />

              <span className="text-xs font-bold tracking-wide text-[#0B5D54] uppercase">
                Dashboard Monitoring
              </span>
            </div>

            <h1 className="text-[32px] md:text-[42px] leading-tight font-black tracking-tight text-[#052E2B]">
              Monitoring Panen
              <span className="block text-[#0B5D54]">
                Real-Time SIPEKA
              </span>
            </h1>

            <p className="mt-4 text-[15px] text-slate-500 leading-7 max-w-2xl">
              Pantau seluruh aktivitas panen, produktivitas pemanen,
              dan perhitungan premi secara modern dan terintegrasi.
            </p>

          </div>

          {/* RIGHT */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">

            {/* SEARCH */}
            <div className="relative w-full sm:w-[300px]">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Cari blok atau pemanen..."
                className="
                  w-full
                  h-[54px]
                  pl-12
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

            {/* BUTTONS */}
            <div className="flex items-center gap-3">

              <button
                className="
                  w-[54px]
                  h-[54px]
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  flex
                  items-center
                  justify-center
                  hover:bg-slate-50
                  transition-all
                "
              >
                <Bell size={20} className="text-slate-600" />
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
                <Plus size={18} />
                Input Panen
              </button>

            </div>
          </div>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {stats.map((item, index) => (
          <div
            key={index}
            className={`
              relative
              overflow-hidden
              rounded-[30px]
              p-6
              bg-gradient-to-br
              ${item.color}
              border
              border-slate-200
              shadow-[0_15px_40px_rgba(0,0,0,0.06)]
            `}
          >

            <div className="flex items-start justify-between">

              <div>

                <p className={`text-[11px] font-bold tracking-[0.18em] uppercase opacity-70 ${item.text}`}>
                  {item.label}
                </p>

                <h3 className={`mt-4 text-[38px] leading-none font-black tracking-tight ${item.text}`}>
                  {item.value}
                </h3>

                <p className={`mt-3 text-sm opacity-70 ${item.text}`}>
                  {item.desc}
                </p>

              </div>

              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.iconBg}`}>
                <item.icon
                  size={26}
                  className={item.text}
                />
              </div>

            </div>

          </div>
        ))}

      </div>

      {/* MONITORING */}
      <div className="space-y-5">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-[28px] font-black tracking-tight text-[#052E2B]">
              Monitoring Blok Aktif
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Aktivitas panen dan progres produksi hari ini
            </p>
          </div>

          <button className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#0B5D54] hover:underline">
            Lihat Semua
            <ChevronRight size={16} />
          </button>

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          {activeBlocks.map((block) => (
            <div
              key={block.id}
              className="
                bg-white
                rounded-[32px]
                border
                border-slate-200
                p-7
                shadow-[0_15px_45px_rgba(0,0,0,0.05)]
                hover:-translate-y-1
                transition-all
              "
            >

              {/* TOP */}
              <div className="flex items-start justify-between">

                <div>

                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#B9FF66]/30 border border-[#B9FF66]/40 mb-5">
                    <div className="w-2 h-2 rounded-full bg-[#0B5D54]" />

                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#052E2B]">
                      Sedang Berjalan
                    </span>
                  </div>

                  <h3 className="text-[28px] leading-tight font-black tracking-tight text-[#052E2B]">
                    {block.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={15} />
                    {block.subtitle}
                  </div>

                </div>

                <div className="w-14 h-14 rounded-2xl bg-[#0B5D54]/5 flex items-center justify-center">
                  <LayoutDashboard
                    size={24}
                    className="text-[#0B5D54]"
                  />
                </div>

              </div>

              {/* PROGRESS */}
              <div className="mt-8">

                <div className="flex items-center justify-between mb-3">

                  <span className="text-sm font-semibold text-slate-600">
                    Progress Produksi
                  </span>

                  <span className="text-sm font-black text-[#0B5D54]">
                    {block.progress}%
                  </span>

                </div>

                <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden">

                  <div
                    className="
                      h-full
                      rounded-full
                      bg-gradient-to-r
                      from-[#052E2B]
                      via-[#0B5D54]
                      to-[#B9FF66]
                    "
                    style={{ width: `${block.progress}%` }}
                  />

                </div>

                <div className="mt-4 flex items-center justify-between text-sm">

                  <div>
                    <p className="font-bold text-[#052E2B]">
                      {block.current}
                    </p>

                    <p className="text-slate-400 text-xs mt-1">
                      Produksi Saat Ini
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-[#052E2B]">
                      {block.target}
                    </p>

                    <p className="text-slate-400 text-xs mt-1">
                      Target Produksi
                    </p>
                  </div>

                </div>

              </div>

              {/* FOOTER */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold text-[#052E2B]">
                    {block.workers}
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    Tim aktif di lapangan
                  </p>
                </div>

                <button
                  className="
                    h-[50px]
                    px-5
                    rounded-2xl
                    bg-[#052E2B]
                    text-white
                    text-sm
                    font-semibold
                    flex
                    items-center
                    gap-2
                    hover:bg-[#0B5D54]
                    transition-all
                  "
                >
                  Detail
                  <ArrowUpRight size={16} />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;