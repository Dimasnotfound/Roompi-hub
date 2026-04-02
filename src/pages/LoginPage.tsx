import { Eye, EyeOff, Home, Lock, Mail } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createDemoSession } from '../lib/demo-session';

type LocationState = {
  from?: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LocationState | null) ?? null;

  const [email, setEmail] = useState('admin@roompi.demo');
  const [password, setPassword] = useState('roompi-demo');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const redirectTarget = useMemo(() => state?.from || '/admin', [state]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    window.setTimeout(() => {
      createDemoSession(email);
      navigate(redirectTarget, { replace: true });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-green-50 to-green-100 p-4">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-5xl items-center justify-center">
        <div className="relative flex w-full overflow-hidden rounded-[2rem] border border-green-100 bg-white/85 shadow-2xl shadow-green-950/10 backdrop-blur-lg md:min-h-[680px]">
          <div className="hidden w-1/2 items-center justify-center bg-gradient-to-br from-[#05A848]/10 via-green-50 to-white p-10 md:flex">
            <div className="relative">
              <img
                src="/images/login.png"
                alt="Login illustration"
                className="w-full max-w-md rounded-[2rem] border border-green-100 bg-white object-contain p-4 shadow-2xl"
              />
              <div className="absolute -left-6 top-10 h-20 w-20 rounded-full bg-green-200/40 blur-2xl" />
              <div className="absolute -bottom-4 right-0 h-24 w-24 rounded-full bg-yellow-100/60 blur-2xl" />
            </div>
          </div>

          <div className="relative flex flex-1 flex-col justify-center px-6 py-10 sm:p-12">
            <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/90 px-4 py-2 text-sm font-semibold text-[#05A848] shadow-sm transition hover:bg-[#05A848] hover:text-white"
              >
                <Home size={18} />
                Ke Beranda
              </Link>
            </div>

            <div className="mb-6 flex flex-col items-center pt-10 sm:pt-0">
              <img src="/images/logo-app.png" alt="Roompi logo" className="mb-3 h-20 w-20 rounded-[1.6rem] bg-white object-cover p-1 shadow-lg" />
              <h1 className="text-center text-3xl font-extrabold text-[#05A848]">Selamat Datang</h1>
              <p className="mt-2 max-w-md text-center text-sm leading-6 text-slate-500">
                Masuk untuk melihat flow autentikasi demo dan membuka dashboard admin yang sudah diisi data dummy.
              </p>
            </div>

            <form className="space-y-4" onSubmit={onSubmit}>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-700 shadow-sm outline-none transition focus:border-[#05A848] focus:ring-4 focus:ring-green-100"
                    placeholder="nama@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    type={showPassword ? 'text' : 'password'}
                    className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-12 text-slate-700 shadow-sm outline-none transition focus:border-[#05A848] focus:ring-4 focus:ring-green-100"
                    placeholder="Password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-slate-600">
                Kredensial demo bebas. Tombol masuk hanya membuat sesi lokal dan tidak mengakses backend asli.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#05A848] px-5 py-3 font-semibold text-white shadow-lg shadow-green-900/15 transition hover:bg-[#04873b] disabled:cursor-progress disabled:opacity-75"
              >
                {loading ? 'Memproses...' : 'Masuk'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

