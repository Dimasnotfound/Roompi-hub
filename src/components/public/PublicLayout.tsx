import { Outlet } from 'react-router-dom';
import { PublicFooter } from './PublicFooter';
import { PublicNavbar } from './PublicNavbar';

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}

