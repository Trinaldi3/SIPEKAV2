// MAINLAYOUT.jsx

import React, { Suspense } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  History,
  Settings,
  LogOut,
  User,
  ArrowUpRight,
  Bell,
  Search,
} from 'lucide-react';

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const user = {
    name: "Baha Silaen",
    role: "Owner / Admin",
    email: "baha.silaen@sipeka.id"
  };

  const menuItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard
    },
    {
      path: '/input-panen',
      label: 'Input Panen',
      icon: ClipboardList
    },
    {
      path: '/history',
      label: 'Riwayat Gaji',
      icon: History
    },
    {
      path: '/settings',
      label: 'Pengaturan',
      icon: Settings
    },
  ];

  return (
    <div className="flex h-screen bg-[#F4F7FA] overflow-hidden">

      {/* SIDEBAR */}
      <aside className="w-[300px] bg-gradient-to-b from-[#042825] via-[#0B5D54] to-[#127363] text-white flex flex-col px-6 py-7 relative overflow-hidden">

        {/* Blur */}
        <div className="absolute -top-24 -left-24 w-52 h-52 bg-[#B9FF66]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-52 h-52 bg-cyan-400/10 rounded-full blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-4 mb-12">

          <div className="w-14 h-14 rounded-2xl bg-[#B9FF66] flex items-center justify-center shadow-xl">
            <LayoutDashboard
              size={28}
              className="text-[#042825]"
            />
          </div>

          <div>
            <h1 className="text-3xl font-black italic tracking-tight">
              SIPEKA
            </h1>

            <p className="text-sm text-white/65 tracking-wide">
              Smart Payroll
            </p>
          </div>

        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex-1 space-y-3">

          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  group
                  flex
                  items-center
                  justify-between
                  px-5
                  py-4
                  rounded-2xl
                  transition-all
                  duration-300
                  border
                  ${isActive
                    ? 'bg-white text-[#042825] border-white shadow-xl'
                    : 'bg-white/5 border-white/5 hover:bg-white/10 text-white'
                  }
                `}
              >

                <div className="flex items-center gap-4">

                  <div className={`
                    w-11
                    h-11
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    transition-all
                    duration-300
                    ${isActive
                      ? 'bg-[#B9FF66]'
                      : 'bg-white/10 group-hover:bg-[#B9FF66]/20'
                    }
                  `}>
                    <item.icon
                      size={20}
                      className={isActive ? 'text-[#042825]' : 'text-white'}
                    />
                  </div>

                  <div>
                    <p className={`
                      text-[15px]
                      font-semibold
                      ${isActive ? 'text-[#042825]' : 'text-white'}
                    `}>
                      {item.label}
                    </p>
                  </div>

                </div>

                {isActive && (
                  <ArrowUpRight
                    size={18}
                    className="text-[#042825]"
                  />
                )}

              </Link>
            );
          })}

        </nav>

        {/* User Card */}
        <div className="relative z-10 mt-8">

          <div className="bg-white/10 border border-white/10 rounded-3xl p-4 backdrop-blur-md">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-2xl bg-[#B9FF66] flex items-center justify-center flex-shrink-0">
                <User
                  size={24}
                  className="text-[#042825]"
                />
              </div>

              <div className="min-w-0">

                <h3 className="font-semibold text-white truncate">
                  {user.name}
                </h3>

                <p className="text-xs text-white/60 mt-1 truncate">
                  {user.email}
                </p>

                <div className="mt-2 inline-flex px-3 py-1 rounded-full bg-[#B9FF66]/15">
                  <span className="text-[10px] font-bold tracking-wide text-[#B9FF66] uppercase">
                    {user.role}
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* Logout */}
          <button
            onClick={() => navigate('/login')}
            className="
              mt-4
              w-full
              h-[54px]
              rounded-2xl
              bg-white/10
              border
              border-white/10
              flex
              items-center
              justify-center
              gap-3
              text-white
              font-semibold
              transition-all
              duration-300
              hover:bg-red-500
              hover:border-red-500
            "
          >

            <LogOut size={18} />

            <span>Keluar</span>

          </button>

        </div>

      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <header className="h-[95px] bg-white border-b border-slate-200 px-10 flex items-center justify-between">

          {/* Left */}
          <div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B9FF66]/20 mb-2">

              <span className="text-[11px] font-bold tracking-[0.18em] text-[#0B5D54] uppercase">
                Dashboard Overview
              </span>

            </div>

            <h2 className="text-[30px] font-black tracking-tight text-[#042825]">
              Halo, {user.name.split(' ')[0]} 👋
            </h2>

          </div>

          {/* Right */}
          <div className="flex items-center gap-5">

            {/* Search */}
            <div className="relative">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Cari sesuatu..."
                className="
                  w-[260px]
                  h-[52px]
                  rounded-2xl
                  border
                  border-slate-200
                  bg-[#F8FAFC]
                  pl-12
                  pr-4
                  text-[14px]
                  outline-none
                  focus:border-[#0B5D54]
                  focus:ring-4
                  focus:ring-[#0B5D54]/10
                  transition-all
                "
              />

            </div>

            {/* Notification */}
            <button
              className="
                w-[52px]
                h-[52px]
                rounded-2xl
                border
                border-slate-200
                bg-white
                flex
                items-center
                justify-center
                hover:bg-[#0B5D54]
                hover:text-white
                transition-all
              "
            >

              <Bell size={20} />

            </button>

            {/* Date */}
            <div className="text-right">

              <p className="text-lg font-black text-[#042825]">
                12 MEI 2026
              </p>

              <p className="text-xs tracking-[0.18em] uppercase text-slate-400 mt-1">
                Pekanbaru, Riau
              </p>

            </div>

          </div>

        </header>

        {/* CONTENT */}
        <section className="flex-1 overflow-y-auto p-8 bg-[#F4F7FA]">

          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">

                <div className="w-12 h-12 border-4 border-[#0B5D54]/20 border-t-[#0B5D54] rounded-full animate-spin" />

              </div>
            }
          >

            <div className="max-w-7xl mx-auto">
              <Outlet />
            </div>

          </Suspense>

        </section>

      </main>

    </div>
  );
};

export default MainLayout;