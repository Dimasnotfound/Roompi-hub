import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../../data/mock-data';
import { hasDemoSession } from '../../lib/demo-session';

function navClass(isActive: boolean) {
  return [
    'rounded-full px-4 py-2 text-sm font-medium transition',
    isActive ? 'bg-white/16 text-white' : 'text-white/84 hover:bg-white/10 hover:text-white',
  ].join(' ');
}

export function PublicNavbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const loggedIn = hasDemoSession();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05A848] text-white shadow-lg shadow-green-900/10 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo-app.png" alt="Roompi Hub" className="h-11 w-11 rounded-2xl bg-white object-cover p-1 shadow-md" />
          <div>
            <p className="text-lg font-extrabold leading-none">Entrepreneur Hub</p>
            <p className="text-xs text-white/75">Roompi demo UI replica</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => navClass(isActive)} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}

          <Link
            to={loggedIn ? '/admin' : '/login'}
            className="ml-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#05A848] shadow-md transition hover:bg-green-50"
          >
            {loggedIn ? 'Admin Demo' : 'Masuk'}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex rounded-2xl border border-white/20 p-2 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-[#059441] md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => navClass(isActive)}
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to={loggedIn ? '/admin' : '/login'}
              className="mt-2 rounded-full bg-white px-4 py-2 text-center text-sm font-semibold text-[#05A848]"
            >
              {loggedIn ? 'Buka Admin Demo' : 'Masuk'}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

