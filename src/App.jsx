import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layouts 
const MainLayout = lazy(() => import('./layouts/MainLayout.jsx'));
const AuthLayout = lazy(() => import('./layouts/AuthLayout.jsx'));
const ProtectedRoute = lazy(() => import('./components/ProtectedRoute.jsx')); // Impor pelindung rute

// Pages 
const Login = lazy(() => import('./pages/auth/Login.jsx')); 

// Halaman Dashboard & Admin
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard.jsx'));
const InputPanen = lazy(() => import('./pages/dashboard/InputPanen.jsx'));
const Validasi = lazy(() => import('./pages/dashboard/Validasi.jsx'));
const History = lazy(() => import('./pages/dashboard/History.jsx'));

// Halaman Pemanen
const RincianPremi = lazy(() => import('./pages/pemanen/RincianPremi.jsx'));

function App() {
  return (
    <Router>
      <Suspense fallback={
        <div className="flex h-screen w-full items-center justify-center bg-[#F8FAFC]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6B6B]"></div>
        </div>
      }>
        <Routes>
          {/* Jalur Autentikasi (Bisa diakses publik / tamu yang belum login) */}
          <Route path="/" element={<AuthLayout />}>
            <Route index element={<Navigate to="/login" replace />} />
            <Route path="login" element={<Login />} />
          </Route>

          {/* JALUR UTAMA DENGAN PROTEKSI HAK AKSES */}
          <Route path="/" element={<MainLayout />}>
            
            {/* Rute Khusus Akses Admin */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="input-panen" element={<InputPanen />} />
              <Route path="history" element={<History />} />
              <Route path="validasi/:id_panen" element={<Validasi />} />
            </Route>
            
            {/* Rute Khusus Akses Pemanen */}
            <Route element={<ProtectedRoute allowedRoles={['pemanen']} />}>
              <Route path="rincian-premi" element={<RincianPremi />} />
              <Route path="rincian-premi/:id_pemanen" element={<RincianPremi />} />
            </Route>
            
          </Route>

          {/* Fallback pengalihan jika URL tidak valid */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;