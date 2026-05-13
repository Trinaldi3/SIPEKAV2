import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layouts - Pastikan folder 'layouts' pakai 's'
const MainLayout = lazy(() => import('./layouts/MainLayout.jsx'));
const AuthLayout = lazy(() => import('./layouts/AuthLayout.jsx'));

// Pages - Mengikuti folder 'atuh' sesuai foto image_fe9a96.png
const Login = lazy(() => import('./pages/atuh/Login.jsx')); 

// Halaman Dashboard
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard.jsx'));
const InputPanen = lazy(() => import('./pages/dashboard/InputPanen.jsx'));
const Validasi = lazy(() => import('./pages/dashboard/Validasi.jsx'));
const History = lazy(() => import('./pages/dashboard/History.jsx'));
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
          {/* Jalur Autentikasi menggunakan AuthLayout */}
          <Route path="/" element={<AuthLayout />}>
            <Route index element={<Navigate to="/login" />} />
            <Route path="login" element={<Login />} />
          </Route>

          {/* Jalur Utama menggunakan MainLayout */}
          <Route path="/" element={<MainLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="input-panen" element={<InputPanen />} />
            <Route path="validasi" element={<Validasi />} />
            <Route path="history" element={<History />} />
            <Route path="rincian-premi" element={<RincianPremi />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;