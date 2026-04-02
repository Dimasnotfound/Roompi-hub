import type { ReactNode } from 'react';

type AdminMetricCardProps = {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
  tone: 'blue' | 'green' | 'amber' | 'emerald' | 'violet' | 'pink' | 'rose' | 'cyan';
};

const toneMap: Record<AdminMetricCardProps['tone'], string> = {
  blue: 'border-blue-100 bg-blue-50 text-blue-600',
  green: 'border-green-100 bg-green-50 text-green-600',
  amber: 'border-amber-100 bg-amber-50 text-amber-600',
  emerald: 'border-emerald-100 bg-emerald-50 text-emerald-600',
  violet: 'border-violet-100 bg-violet-50 text-violet-600',
  pink: 'border-pink-100 bg-pink-50 text-pink-600',
  rose: 'border-rose-100 bg-rose-50 text-rose-600',
  cyan: 'border-cyan-100 bg-cyan-50 text-cyan-600',
};

export function AdminMetricCard({ title, value, description, icon, tone }: AdminMetricCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className={["grid h-12 w-12 place-items-center rounded-2xl border", toneMap[tone]].join(' ')}>{icon}</div>
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        </div>
      </div>
    </div>
  );
}

