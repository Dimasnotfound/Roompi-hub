import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { catalogContent } from '../data/mock-data';
import { SectionHeader } from '../components/public/SectionHeader';

type CatalogPageProps = {
  kind: keyof typeof catalogContent;
};

export function CatalogPage({ kind }: CatalogPageProps) {
  const content = catalogContent[kind];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <SectionHeader
        eyebrow="Catalog Demo"
        title={content.title}
        description={content.description}
        action={
          <Link to="/login" className="inline-flex items-center gap-2 rounded-full bg-[#05A848] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#04873b]">
            Masuk ke Admin
            <ArrowRight size={16} />
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        {content.stats.map((stat) => (
          <div key={stat} className="rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm">
            <p className="text-lg font-bold text-slate-900">{stat}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {content.items.map((item) => (
          <article key={item.title} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <img src="/images/no-data-image.png" alt={item.title} className="h-44 w-full object-cover" />
            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-[#05A848]">{item.badge}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">demo</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm font-medium text-slate-500">{item.subtitle}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.meta}. Komponen ini sengaja dibuat konsisten agar mudah diperluas ke data real.</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

