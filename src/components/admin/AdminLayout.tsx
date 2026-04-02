import { Bell, Search } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';

function getPageTitle(pathname: string) {
  if (pathname.startsWith('/admin/users')) return 'Manajemen User';
  if (pathname.startsWith('/admin/forum')) return 'Forum';
  if (pathname.startsWith('/admin/home-controller')) return 'Home Controller';
  return 'Dashboard';
}

export function AdminLayout() {
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);

  return (
    <div className="min-h-screen bg-[#f4f8f5]">
      <AdminSidebar />

      <div className="md:ml-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#05A848]">Roompi Demo</p>
              <h1 className="text-2xl font-bold text-slate-900">{pageTitle}</h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-500 sm:flex">
                <Search size={16} />
                Cari tenant, forum, atau kelas
              </div>
              <button type="button" className="rounded-full border border-slate-200 bg-white p-3 text-slate-500 shadow-sm">
                <Bell size={18} />
              </button>
              <Link
                to="/"
                className="hidden rounded-full bg-[#05A848] px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[#04873b] sm:inline-flex"
              >
                Kembali ke Publik
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

