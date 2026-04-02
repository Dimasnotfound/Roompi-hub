import { homeControllerSections } from '../data/mock-data';

function badgeClass(status: string) {
  return status === 'Aktif' ? 'bg-green-100 text-[#05A848]' : 'bg-amber-100 text-amber-700';
}

export function AdminHomeControllerPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Home Controller Preview</h2>
        <p className="mt-2 text-sm leading-7 text-slate-500">
          Halaman ini meniru area pengelolaan blok landing page. Tidak ada penyimpanan real, tetapi struktur kartunya tetap disiapkan untuk presentasi.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {homeControllerSections.map((section) => (
            <article key={section.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-slate-900">{section.title}</h3>
                <span className={["rounded-full px-3 py-1 text-xs font-semibold", badgeClass(section.status)].join(' ')}>{section.status}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.description}</p>
              <div className="mt-4 flex gap-3">
                <button type="button" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                  Edit Blok
                </button>
                <button type="button" className="rounded-full bg-[#05A848] px-4 py-2 text-sm font-semibold text-white shadow-sm">
                  Simpan Demo
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

