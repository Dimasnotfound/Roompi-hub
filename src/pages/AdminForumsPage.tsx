import { forumRows } from '../data/mock-data';

function badgeClass(status: string) {
  switch (status.toLowerCase()) {
    case 'hot':
      return 'bg-rose-100 text-rose-700';
    case 'admin':
      return 'bg-blue-100 text-blue-700';
    case 'vendor':
      return 'bg-violet-100 text-violet-700';
    default:
      return 'bg-slate-100 text-slate-600';
  }
}

export function AdminForumsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Moderasi forum</h2>
        <p className="mt-2 text-sm leading-7 text-slate-500">Tampilan ini meniru pola daftar forum dan badge status pada halaman admin forum source.</p>

        <div className="mt-6 space-y-4">
          {forumRows.map((row) => (
            <article key={row.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{row.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{row.meta}</p>
                </div>
                <span className={["rounded-full px-3 py-1 text-xs font-semibold", badgeClass(row.status)].join(' ')}>{row.status}</span>
              </div>
              <div className="mt-4 flex gap-3">
                <button type="button" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                  Lihat Detail
                </button>
                <button type="button" className="rounded-full bg-[#05A848] px-4 py-2 text-sm font-semibold text-white shadow-sm">
                  Approve
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Aturan moderasi</h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            Prioritaskan thread dengan badge <strong>Hot</strong> untuk menjaga respons komunitas tetap cepat.
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            Pastikan thread vendor menyertakan konteks transaksi atau kebutuhan sebelum dipublikasikan lebih luas.
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            Komponen ini hanya demonstrasi UI dan tidak menulis perubahan ke backend asli.
          </div>
        </div>
      </section>
    </div>
  );
}

