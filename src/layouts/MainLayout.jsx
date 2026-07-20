import React, { Suspense, useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  History,
  ShieldCheck,
  LogOut,
  User,
  ArrowUpRight,
  Bell,
  Menu,
  X,
  Wallet
} from 'lucide-react';

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState("");
  const [user, setUser] = useState({
    name: "Baha Silaen",
    role: "Owner / Admin",
    email: "baha.silaen@sipeka.id"
  });

  const [role, setRole] = useState('admin');

  useEffect(() => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    const formattedDate = new Date().toLocaleDateString('id-ID', options).toUpperCase();
    setCurrentDate(formattedDate);

    const storedRole = localStorage.getItem('role') || 'admin';
    setRole(storedRole);

    if (storedRole === 'pemanen') {
      setUser({
        name: "Pemanen SIPEKA",
        role: "Pemanen Aktif",
        email: "pemanen@sipeka.id"
      });
    } else {
      setUser({
        name: "Baha Silaen",
        role: "Owner / Admin",
        email: "baha.silaen@sipeka.id"
      });
    }
  }, []);

  // Menu navigasi khusus Admin / Pemilik Kebun (Memuat Validasi Gaji di sini)
 // Menu navigasi khusus Admin / Pemilik Kebun
  const adminMenu = [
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
      path: '/dashboard', // Mengarahkan ke dashboard agar aman dan tidak memicu error parameter URL
      label: 'Validasi Gaji',
      icon: ShieldCheck,
    }
  ];

  // Menu navigasi khusus Pemanen
  const pemanenMenu = [
    {
      path: '/rincian-premi',
      label: 'Rincian Premi',
      icon: Wallet
    }
  ];

  const activeMenu = role === 'pemanen' ? pemanenMenu : adminMenu;

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col px-6 py-7 relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-52 h-52 bg-[#B9FF66]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-52 h-52 bg-cyan-400/10 rounded-full blur-3xl" />

      <div className="relative z-10 flex items-center gap-4 mb-12 mt-6 lg:mt-0">
        <div className="w-14 h-14 rounded-2xl bg-[#B9FF66] flex items-center justify-center shadow-xl shrink-0">
          <LayoutDashboard size={28} className="text-[#042825]" />
        </div>
        <div>
          <h1 className="text-3xl font-black italic tracking-tight text-white">SIPEKA</h1>
          <p className="text-sm text-white/65 tracking-wide">Smart Payroll</p>
        </div>
      </div>

      <nav className="relative z-10 flex-1 space-y-3">
        {activeMenu.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={`group flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 border ${
                isActive
                  ? 'bg-white text-[#042825] border-white shadow-xl'
                  : 'bg-white/5 border-white/5 hover:bg-white/10 text-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isActive ? 'bg-[#B9FF66]' : 'bg-white/10 group-hover:bg-[#B9FF66]/20'
                }`}>
                  <item.icon size={20} className={isActive ? 'text-[#042825]' : 'text-white'} />
                </div>
                <div>
                  <p className={`text-[15px] font-semibold ${isActive ? 'text-[#042825]' : 'text-white'}`}>
                    {item.label}
                  </p>
                </div>
              </div>
              {isActive && <ArrowUpRight size={18} className="text-[#042825]" />}
            </Link>
          );
        })}
      </nav>

      <div className="relative z-10 mt-8 shrink-0">
        <div className="bg-white/10 border border-white/10 rounded-3xl p-4 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#B9FF66] flex items-center justify-center flex-shrink-0">
              <User size={24} className="text-[#042825]" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-white truncate">{user.name}</h3>
              <p className="text-xs text-white/60 mt-1 truncate">{user.email}</p>
              <div className="mt-2 inline-flex px-3 py-1 rounded-full bg-[#B9FF66]/15">
                <span className="text-[10px] font-bold tracking-wide text-[#B9FF66] uppercase">
                  {user.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-4 w-full h-[54px] rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center gap-3 text-white font-semibold transition-all duration-300 hover:bg-red-500 hover:border-red-500 cursor-pointer"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#F4F7FA] overflow-hidden relative">
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-[1000] lg:hidden w-11 h-11 rounded-2xl bg-[#0B5D54] text-white flex items-center justify-center shadow-lg shadow-[#0B5D54]/20 cursor-pointer"
      >
        {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-[990] bg-slate-900/40 backdrop-blur-sm lg:hidden animate-in fade-in" 
        />
      )}
      
      <aside className={`fixed inset-y-0 left-0 z-[995] w-[300px] bg-gradient-to-b from-[#042825] via-[#0B5D54] to-[#127363] text-white transition-transform duration-300 ease-in-out lg:hidden shadow-2xl ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <SidebarContent />
      </aside>

      <aside className="hidden lg:flex w-[300px] bg-gradient-to-b from-[#042825] via-[#0B5D54] to-[#127363] text-white flex-col shrink-0">
        <SidebarContent />
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden w-full h-full">
        <header className="h-[85px] sm:h-[95px] bg-white border-b border-slate-200 px-6 sm:px-10 pl-16 sm:pl-10 flex items-center justify-between shrink-0">
          <div className="hidden sm:block">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B9FF66]/20 mb-2">
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#0B5D54] uppercase">
                {role === 'pemanen' ? 'Pemanen Area' : 'Dashboard Overview'}
              </span>
            </div>
            <h2 className="text-[24px] sm:text-[30px] font-black tracking-tight text-[#042825]">
              Halo, {user.name.split(' ')[0]} 👋
            </h2>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 w-full justify-end sm:w-auto">
            <button className="w-[44px] sm:w-[52px] h-[44px] sm:h-[52px] rounded-2xl border border-slate-200 bg-white flex items-center justify-center hover:bg-[#0B5D54] hover:text-white transition-all shrink-0 cursor-pointer">
              <Bell size={20} />
            </button>

            <div className="text-right shrink-0">
              <p className="text-sm sm:text-lg font-black text-[#042825]">
                {currentDate}
              </p>
              <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-slate-400 mt-1">
                Pekanbaru, Riau
              </p>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#F4F7FA]">
          <Suspense fallback={
            <div className="flex h-full items-center justify-center">
              <div className="w-12 h-12 border-4 border-[#0B5D54]/20 border-t-[#0B5D54] rounded-full animate-spin" />
            </div>
          }>
            <div className="max-w-7xl mx-auto h-full">
              <Outlet />
            </div>
          </Suspense>
        </section>
      </main>

    </div>
  );
};

export default MainLayout;