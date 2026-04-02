import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RequireSession } from './lib/RequireSession';
import { AdminLayout } from './components/admin/AdminLayout';
import { PublicLayout } from './components/public/PublicLayout';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminForumsPage } from './pages/AdminForumsPage';
import { AdminHomeControllerPage } from './pages/AdminHomeControllerPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="produk" element={<CatalogPage kind="produk" />} />
          <Route path="forum" element={<CatalogPage kind="forum" />} />
          <Route path="kelas" element={<CatalogPage kind="kelas" />} />
        </Route>

        <Route path="/login" element={<LoginPage />} />

        <Route element={<RequireSession />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="forum" element={<AdminForumsPage />} />
            <Route path="home-controller" element={<AdminHomeControllerPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

