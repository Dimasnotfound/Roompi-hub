import { Menu, X, LogOut } from 'lucide-react';
import { useMemo, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { adminSidebarLinks } from '../../data/mock-data';
import { clearDemoSession, getDemoSession } from '../../lib/demo-session';

function normalize(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/';
}

export function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const session = getDemoSession();
  const currentPath = normalize(location.pathname);

  const links = useMemo(() => adminSidebarLinks, []);

  const logout = () => {
    clearDemoSession();
    navigate('/login', { replace: true });
  };

  const content = (
    <aside className="flex h-full flex-col bg-gradient-to-b from-[#05A848] via-[#059d44] to-[#04753a] text-white">
      <div className="flex items-center gap-3 px-5 py-5">
        <img src="/images/logo-app.png" alt="Roompi Hub" className="h-11 w-11 rounded-2xl bg-white p-1 object-cover shadow-lg" />
        <div>
          <p className="text-xl font-extrabold">Admin Panel</p>
          <p className="text-xs text-white/70">Roompi Demo</p>
        </div>
      </div>

      <nav className="flex-1 px-3 pb-6">
        <ul className="space-y-1.5">
          {links.map((item) => {
            const isActive = item.to === '/admin' ? currentPath === '/admin' : currentPath.startsWith(item.to);
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={[
                    'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition',
                    isActive ? 'bg-white text-[#05A848] shadow-md' : 'text-white/80 hover:bg-white/10 hover:text-white',
                  ].join(' ')}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/10 px-5 py-5">
        <div className="mb-4 flex items-center gap-3">
          <img src="/images/avatar-placeholder.jpg" alt="Admin avatar" className="h-11 w-11 rounded-full border border-white/30 object-cover" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{session?.name ?? 'Admin Demo'}</p>
            <p className="truncate text-xs text-white/70">{session?.email ?? 'roompi@demo.test'}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
        >
          <LogOut size={16} />
          Keluar
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className="fixed left-4 top-4 z-50 md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-2xl bg-[#05A848] p-3 text-white shadow-lg"
        >
          <Menu size={22} />
        </button>
      </div>

      <div className="hidden md:block md:fixed md:inset-y-0 md:left-0 md:w-72 md:shadow-2xl">{content}</div>

      {open ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-slate-950/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 shadow-2xl">{content}</div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 rounded-2xl bg-white p-2 text-slate-700 shadow"
          >
            <X size={20} />
          </button>
        </div>
      ) : null}
    </>
  );
}


