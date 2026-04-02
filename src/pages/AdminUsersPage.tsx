import { tenantRows } from '../data/mock-data';

function badgeClass(status: string) {
  switch (status.toLowerCase()) {
    case 'active':
    case 'verified':
      return 'bg-green-100 text-[#05A848]';
    case 'pending':
    case 'review':
      return 'bg-amber-100 text-amber-700';
    default:
      return 'bg-slate-100 text-slate-600';
  }
}

export function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Daftar user demo</h2>
            <p className="mt-2 text-sm leading-7 text-slate-500">Tabel ini mewakili tampilan manajemen user pada source, tetapi seluruh isinya dummy.</p>
          </div>
          <button type="button" className="rounded-full bg-[#05A848] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#04873b]">
            Tambah User Demo
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead className="bg-slate-50 text-sm font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-4">Nama</th>
                <th className="px-5 py-4">Email</th>
                <th className="px-5 py-4">Meta</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white text-sm text-slate-700">
              {tenantRows.map((row) => (
                <tr key={row.name}>
                  <td className="px-5 py-4 font-semibold text-slate-900">{row.name}</td>
                  <td className="px-5 py-4">{row.email}</td>
                  <td className="px-5 py-4">{row.meta}</td>
                  <td className="px-5 py-4">
                    <span className={["rounded-full px-3 py-1 text-xs font-semibold", badgeClass(row.status)].join(' ')}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

