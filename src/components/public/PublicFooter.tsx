import { Link } from 'react-router-dom';
import { navLinks, partners } from '../../data/mock-data';

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white/90 pt-10 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src="/images/logo-app.png" alt="Roompi Hub" className="h-12 w-12 rounded-2xl bg-slate-100 object-cover p-1 shadow-sm" />
              <div>
                <p className="text-lg font-bold text-[#05A848]">Roompi Hub</p>
                <p className="text-sm text-slate-500">Demo UI berbasis React</p>
              </div>
            </div>
            <p className="text-sm leading-7 text-slate-600">
              Versi demo ini hanya menyalin tampilan utama dari project sumber untuk keperluan portofolio,
              tanpa API dan tanpa logika bisnis aslinya.
            </p>
          </div>

          <div>
            <p className="mb-4 text-base font-bold text-[#05A848]">Navigasi</p>
            <ul className="space-y-3 text-sm text-slate-600">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition hover:text-[#05A848]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-base font-bold text-[#05A848]">Partner Demo</p>
            <ul className="space-y-3 text-sm text-slate-600">
              {partners.map((partner) => (
                <li key={partner}>{partner}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-base font-bold text-[#05A848]">Kontak</p>
            <div className="space-y-3 text-sm text-slate-600">
              <p>Rumah Pintar Jember</p>
              <p>(+62) 853-4228-0208</p>
              <p>JL. Simpang Tiga, Desa Karangharjo, Silo, Jember</p>
              <Link
                to="/kelas"
                className="inline-flex rounded-full border border-[#05A848] px-4 py-2 font-semibold text-[#05A848] transition hover:bg-green-50"
              >
                Lihat Kelas
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
          Copyright © 2026 Roompi Demo. UI adaptation from roompi-hub for portfolio presentation only.
        </div>
      </div>
    </footer>
  );
}

