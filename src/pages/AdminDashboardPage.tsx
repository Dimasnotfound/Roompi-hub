import type { ReactNode } from 'react';
import { ArrowUpRight, ChartColumnBig, Clock3, FolderGit2, TrendingUp } from 'lucide-react';
import {
  adminActivityFeed,
  adminOverviewBars,
  adminPrimaryMetrics,
  adminSecondaryMetrics,
  communityPosts,
  featuredClasses,
  featuredProducts,
  roleBreakdown,
} from '../data/mock-data';
import { AdminMetricCard } from '../components/admin/AdminMetricCard';

function Panel({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-500">{description}</p>
      </div>
      {children}
    </section>
  );
}

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminPrimaryMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <AdminMetricCard
              key={metric.title}
              title={metric.title}
              value={metric.value}
              description={metric.description}
              icon={<Icon size={20} />}
              tone={metric.tone as 'blue' | 'green' | 'amber' | 'emerald'}
            />
          );
        })}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminSecondaryMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <AdminMetricCard
              key={metric.title}
              title={metric.title}
              value={metric.value}
              description={metric.description}
              icon={<Icon size={20} />}
              tone={metric.tone as 'violet' | 'pink' | 'rose' | 'cyan'}
            />
          );
        })}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Panel title="Ringkasan pertumbuhan 7 hari" description="Blok ini meniru section insight dan growth dari dashboard admin source.">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl bg-slate-50 p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Performa mingguan</p>
                  <p className="text-2xl font-bold text-slate-900">Naik 18%</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-100 text-[#05A848]">
                  <TrendingUp size={20} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-4">
                {adminOverviewBars.map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-3">
                    <div className="flex h-36 w-full items-end rounded-full bg-white px-3 py-3 shadow-inner">
                      <div
                        className="w-full rounded-full bg-gradient-to-t from-[#05A848] to-emerald-300"
                        style={{ height: `${item.value}%` }}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-slate-700">{item.value}</p>
                      <p className="text-xs text-slate-500">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-700">Distribusi peran</p>
              <div className="mt-5 space-y-4">
                {roleBreakdown.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-600">
                      <span>{item.label}</span>
                      <span>{item.value}</span>
                    </div>
                    <div className="h-3 rounded-full bg-white shadow-inner">
                      <div className="h-3 rounded-full bg-[#05A848]" style={{ width: `${(item.value / 680) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <Panel title="Aktivitas terakhir" description="Feed singkat ini menggantikan data live activity pada project asli dengan dummy activity yang relevan.">
          <div className="space-y-4">
            {adminActivityFeed.map((activity, index) => (
              <article key={activity} className="flex gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-green-100 text-[#05A848]">
                  {index % 2 === 0 ? <FolderGit2 size={18} /> : <Clock3 size={18} />}
                </div>
                <div>
                  <p className="text-sm leading-7 text-slate-700">{activity}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">baru saja</p>
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Kelas aktif" description="Daftar kelas dummy ini menjaga struktur list panel pada dashboard admin.">
          <div className="space-y-4">
            {featuredClasses.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{item.mentor}</p>
                  </div>
                  <ChartColumnBig size={18} className="text-[#05A848]" />
                </div>
                <p className="mt-3 text-sm text-slate-600">{item.mode} • {item.seats}</p>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="Produk tenant" description="Card produk mengikuti ritme visual serupa dengan area manajemen produk pada source.">
          <div className="space-y-4">
            {featuredProducts.map((item) => (
              <article key={item.name} className="flex gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <img src="/images/no-data-image.png" alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.seller}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 text-sm">
                    <span className="rounded-full bg-white px-3 py-1 font-medium text-slate-600">{item.category}</span>
                    <span className="font-bold text-[#05A848]">{item.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="Forum paling ramai" description="Section kanan ini meniru panel papan peringkat atau daftar teratas pada dashboard asli.">
          <div className="space-y-4">
            {communityPosts.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-[#05A848]">{item.badge}</span>
                  <ArrowUpRight size={16} className="text-slate-400" />
                </div>
                <h3 className="mt-3 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.author}</p>
                <p className="mt-3 text-sm font-medium text-slate-700">{item.replies} balasan aktif</p>
              </article>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}


