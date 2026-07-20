import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // 1. Jika belum ada token login, lempar kembali ke halaman login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Jika role pengguna saat ini tidak ada dalam daftar yang diizinkan (allowedRoles), tolak akses
  if (allowedRoles && !allowedRoles.includes(role)) {
    // Arahkan admin kembali ke dashboard, dan pemanen ke rincian premi
    return <Navigate to={role === 'admin' ? '/dashboard' : '/rincian-premi'} replace />;
  }

  // 3. Jika lolos verifikasi, muat sub-halaman di dalamnya (Outlet)
  return <Outlet />;
};

export default ProtectedRoute;