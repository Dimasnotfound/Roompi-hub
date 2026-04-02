import { ArrowRight, CheckCircle2, Play, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  communityPosts,
  facilities,
  featuredClasses,
  featuredProducts,
  heroStats,
  testimonials,
  faqItems,
} from '../data/mock-data';
import { SectionHeader } from '../components/public/SectionHeader';

export function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(5,168,72,0.16),_transparent_36%)]" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
          <div className="relative z-10">
            <p className="inline-flex rounded-full border border-green-200 bg-white/80 px-4 py-2 text-sm font-semibold text-[#05A848] shadow-sm">
              UI-only React demo inspired by roompi-hub
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Platform kolaborasi tenant, mentor, dan kelas dengan nuansa UI hijau yang rapi.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Demo ini menyalin pola landing, login, dan dashboard admin dari project sumber, lalu mengisinya dengan
              konten dummy agar bisa dipresentasikan tanpa backend.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full bg-[#05A848] px-6 py-3 font-semibold text-white shadow-lg shadow-green-900/15 transition hover:bg-[#04873b]"
              >
                Masuk ke Demo
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/kelas"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-[#05A848] hover:text-[#05A848]"
              >
                <Play size={18} />
                Lihat Kelas
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {heroStats.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/60 bg-white/80 p-4 shadow-lg shadow-green-950/5 backdrop-blur">
                  <p className="text-2xl font-extrabold text-slate-900">{item.value}</p>
                  <p className="mt-1 font-semibold text-slate-700">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{item.hint}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="rounded-[2rem] border border-white/60 bg-white/70 p-4 shadow-2xl shadow-green-950/10 backdrop-blur">
              <div className="rounded-[1.75rem] bg-gradient-to-br from-green-50 to-white p-4">
                <img src="/images/login.png" alt="Roompi Hub illustration" className="w-full rounded-[1.5rem] border border-green-100 object-cover shadow-xl" />
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-3xl border border-green-100 bg-white p-5 shadow-xl lg:block">
              <p className="text-sm font-semibold text-slate-500">Insight cepat</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">+18% engagement forum</p>
              <div className="mt-3 flex items-center gap-2 text-sm text-[#05A848]">
                <CheckCircle2 size={16} />
                Respons komunitas minggu ini lebih tinggi.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <SectionHeader
          eyebrow="Fasilitas"
          title="Blok UI utama yang paling menonjol dari source"
          description="Bagian demo ini menekankan section card, statistik, dan navigasi modular yang menjadi karakter utama roompi-hub."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {facilities.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-green-50 text-[#05A848]">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
          <SectionHeader
            eyebrow="Produk"
            title="Etalase tenant"
            description="Card produk dibuat mengikuti pola sederhana source: visual bersih, badge status, harga, dan informasi tenant."
            action={
              <Link to="/produk" className="text-sm font-semibold text-[#05A848]">
                Buka katalog
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <article key={product.name} className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
                <img src="/images/no-data-image.png" alt={product.name} className="h-36 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-[#05A848]">{product.category}</span>
                    <span className="text-sm font-bold text-slate-900">{product.price}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900">{product.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{product.seller}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
          <SectionHeader
            eyebrow="Kelas"
            title="Mentoring yang sedang berjalan"
            description="List kelas ini dibuat supaya ritmenya mirip dengan section kelas pada halaman publik sumber."
          />
          <div className="space-y-4">
            {featuredClasses.map((classItem) => (
              <article key={classItem.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{classItem.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">Mentor: {classItem.mentor}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#05A848] shadow-sm">{classItem.mode}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">Kapasitas aktif: {classItem.seats}. Layout ini sengaja dibuat ringan untuk presentasi UI.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeader
          eyebrow="Komunitas"
          title="Forum yang tampak hidup"
          description="Elemen forum pada demo ini dibuat singkat, tetapi tetap menonjolkan badge, jumlah balasan, dan penulis thread."
        />
        <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
            {communityPosts.map((post) => (
              <article key={post.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{post.title}</h3>
                    <p className="mt-2 text-sm text-slate-500">{post.author}</p>
                  </div>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-[#05A848]">{post.badge}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">Thread ini menampilkan pola card forum yang ringkas dengan penekanan pada aktivitas balasan.</p>
                <p className="mt-3 text-sm font-semibold text-slate-700">{post.replies} balasan</p>
              </article>
            ))}
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-[#082b18] p-7 text-white shadow-xl shadow-green-950/20">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300">Testimoni</p>
            <div className="mt-6 space-y-5">
              {testimonials.map((item) => (
                <article key={item.name} className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur">
                  <Quote size={18} className="text-emerald-300" />
                  <p className="mt-4 text-sm leading-7 text-white/85">{item.quote}</p>
                  <div className="mt-4">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-white/60">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
          <SectionHeader
            eyebrow="FAQ"
            title="Penjelasan singkat untuk kebutuhan presentasi"
            description="Karena ini UI-only demo, bagian FAQ saya isi dengan penjelasan yang langsung menjawab batasan implementasinya."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {faqItems.map((item) => (
              <article key={item.question} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-lg font-bold text-slate-900">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6">
        <div className="rounded-[2rem] bg-gradient-to-r from-[#05A848] to-[#03833a] px-8 py-10 text-white shadow-2xl shadow-green-900/20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-200">Demo Access</p>
              <h2 className="mt-3 text-3xl font-bold">Buka login demo lalu masuk ke dashboard admin dummy.</h2>
              <p className="mt-3 text-sm leading-7 text-emerald-50/85">
                Tidak ada akun real. Cukup isi email dan password apa pun untuk melihat flow login sampai dashboard admin.
              </p>
            </div>
            <Link to="/login" className="inline-flex rounded-full bg-white px-6 py-3 font-semibold text-[#05A848] shadow-lg transition hover:bg-green-50">
              Coba Login Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

