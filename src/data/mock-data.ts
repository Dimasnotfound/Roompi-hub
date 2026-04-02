import {
  Bell,
  ChartColumnBig,
  FileText,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type QuickStat = {
  label: string;
  value: string;
  hint: string;
};

export type FacilityItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProductItem = {
  name: string;
  category: string;
  price: string;
  seller: string;
};

export type ClassItem = {
  title: string;
  mentor: string;
  mode: string;
  seats: string;
};

export type TestimonialItem = {
  name: string;
  role: string;
  quote: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type CommunityPost = {
  title: string;
  author: string;
  replies: number;
  badge: string;
};

export type AdminMetric = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  tone: string;
};

export type TableRow = {
  name: string;
  email?: string;
  status: string;
  meta: string;
};

export type HomeControllerSection = {
  title: string;
  description: string;
  status: string;
};

export const navLinks = [
  { to: '/', label: 'Siswa Belajar' },
  { to: '/produk', label: 'Produk' },
  { to: '/forum', label: 'Forum' },
  { to: '/kelas', label: 'Kelas' },
];

export const heroStats: QuickStat[] = [
  { label: 'Tenant Aktif', value: '128', hint: 'UMKM desa aktif mengelola etalase' },
  { label: 'Kelas Berjalan', value: '24', hint: 'Sesi mentoring mingguan dan bootcamp' },
  { label: 'Forum Diskusi', value: '310', hint: 'Topik aktif seputar bisnis dan operasional' },
  { label: 'Mentor Terverifikasi', value: '18', hint: 'Mentor bisnis, digital, dan produk' },
];

export const facilities: FacilityItem[] = [
  {
    title: 'Dashboard Tenant',
    description: 'Pantau performa produk, stok, dan penjualan dalam satu panel yang rapi.',
    icon: LayoutDashboard,
  },
  {
    title: 'Kelas Pengembangan',
    description: 'Materi terstruktur untuk pemasaran digital, operasional, dan pengembangan bisnis.',
    icon: GraduationCap,
  },
  {
    title: 'Forum Komunitas',
    description: 'Diskusi antarpelaku usaha untuk berbagi insight, vendor, dan praktik lapangan.',
    icon: MessageCircle,
  },
  {
    title: 'Moderasi & Approval',
    description: 'Kelola tenant, mentor, dan konten publik dengan alur approval yang jelas.',
    icon: ShieldCheck,
  },
];

export const featuredProducts: ProductItem[] = [
  { name: 'Kopi Robusta Silo', category: 'Minuman', price: 'Rp48.000', seller: 'Teras Jember' },
  { name: 'Keripik Nangka Premium', category: 'Snack', price: 'Rp32.000', seller: 'Rasa Desa' },
  { name: 'Paket Sambal Kemangi', category: 'Kuliner', price: 'Rp27.500', seller: 'Dapur Pertiwi' },
];

export const featuredClasses: ClassItem[] = [
  { title: 'Optimasi Marketplace untuk UMKM', mentor: 'Rizal Hidayat', mode: 'Online Zoom', seats: '32 peserta' },
  { title: 'Fotografi Produk dengan HP', mentor: 'Nadia Putri', mode: 'Hybrid', seats: '18 peserta' },
  { title: 'Membangun SOP Operasional', mentor: 'Bima Sakti', mode: 'Offline', seats: '24 peserta' },
];

export const testimonials: TestimonialItem[] = [
  {
    name: 'Siska Aprilia',
    role: 'Owner Rasa Desa',
    quote: 'Roompi Hub membantu saya memahami dashboard penjualan dan menyusun promosi yang lebih rapi.',
  },
  {
    name: 'Farhan Maulana',
    role: 'Mentor Branding',
    quote: 'Alur pengelolaan kelas dan forum terasa jelas, jadi saya lebih fokus ke isi materinya.',
  },
  {
    name: 'Intan Permata',
    role: 'Tenant Binaan',
    quote: 'UI-nya ringan, mudah dipahami, dan memudahkan follow-up progress mingguan tenant.',
  },
];

export const faqItems: FaqItem[] = [
  {
    question: 'Apakah demo ini terhubung ke backend asli?',
    answer: 'Tidak. Semua data di project ini adalah dummy agar UI bisa dipresentasikan tanpa dependensi API.',
  },
  {
    question: 'Bagaimana alur login demo?',
    answer: 'Masuk memakai kredensial apa pun, lalu sistem menyimpan sesi lokal dan membuka dashboard admin demo.',
  },
  {
    question: 'Bagian mana yang meniru source roompi-hub?',
    answer: 'Landing publik, halaman login, dashboard admin, sidebar admin, serta warna dan ritme layout utamanya.',
  },
];

export const communityPosts: CommunityPost[] = [
  {
    title: 'Strategi bundling produk snack untuk Ramadan',
    author: 'Alya Rahman',
    replies: 12,
    badge: 'Hot',
  },
  {
    title: 'Vendor kemasan standing pouch yang stabil untuk order 500 pcs',
    author: 'Riska Nur',
    replies: 8,
    badge: 'Vendor',
  },
  {
    title: 'Cara evaluasi performa mentor setiap akhir batch',
    author: 'Tim Operasional',
    replies: 5,
    badge: 'Admin',
  },
];

export const partners = ['Jember Creative Hub', 'Rumah Pintar', 'Bank UMKM', 'Koperasi Desa'];

export const catalogContent = {
  produk: {
    title: 'Etalase Produk Tenant',
    description: 'Tampilan katalog produk dibangun dari pola card, filter, dan highlight yang terinspirasi dari roompi-hub.',
    stats: ['56 produk aktif', '12 kategori', '8 tenant unggulan'],
    items: featuredProducts.map((item, index) => ({
      title: item.name,
      subtitle: item.seller,
      meta: `${item.category} • ${item.price}`,
      badge: index === 0 ? 'Unggulan' : 'Aktif',
    })),
  },
  forum: {
    title: 'Forum Komunitas',
    description: 'Kartu diskusi publik ini meniru ritme layout forum pada source, lalu diisi topik dummy untuk presentasi.',
    stats: ['310 thread', '1.248 balasan', '91 anggota aktif'],
    items: communityPosts.map((item) => ({
      title: item.title,
      subtitle: item.author,
      meta: `${item.replies} balasan`,
      badge: item.badge,
    })),
  },
  kelas: {
    title: 'Kelas & Mentoring',
    description: 'Section kelas menonjolkan mentor, mode pelatihan, dan kapasitas peserta seperti pola UI sumbernya.',
    stats: ['24 kelas aktif', '18 mentor', '540 peserta'],
    items: featuredClasses.map((item) => ({
      title: item.title,
      subtitle: item.mentor,
      meta: `${item.mode} • ${item.seats}`,
      badge: 'Terjadwal',
    })),
  },
} as const;

export const adminPrimaryMetrics: AdminMetric[] = [
  {
    title: 'Total Pengguna',
    value: '1.284',
    description: 'Akun tenant, mentor, dan admin terdaftar',
    icon: Users,
    tone: 'blue',
  },
  {
    title: 'Produk Aktif',
    value: '342',
    description: 'Produk tenant yang tayang di katalog',
    icon: ShoppingBag,
    tone: 'green',
  },
  {
    title: 'Topik Forum',
    value: '310',
    description: 'Diskusi yang masih dibuka untuk balasan',
    icon: MessageCircle,
    tone: 'amber',
  },
  {
    title: 'Approval Rate',
    value: '93%',
    description: 'Tingkat approval tenant dan mentor minggu ini',
    icon: ShieldCheck,
    tone: 'emerald',
  },
];

export const adminSecondaryMetrics: AdminMetric[] = [
  {
    title: 'Kelas Berjalan',
    value: '24',
    description: 'Batch aktif bulan ini',
    icon: GraduationCap,
    tone: 'violet',
  },
  {
    title: 'Home Controller',
    value: '8 blok',
    description: 'Section landing yang sedang aktif',
    icon: Sparkles,
    tone: 'pink',
  },
  {
    title: 'Pending Review',
    value: '17',
    description: 'Akun dan konten menunggu persetujuan',
    icon: Bell,
    tone: 'rose',
  },
  {
    title: 'Laporan Mingguan',
    value: '6',
    description: 'Ringkasan performa tenant terbaru',
    icon: FileText,
    tone: 'cyan',
  },
];

export const adminOverviewBars = [
  { label: 'Pengguna baru', value: 74 },
  { label: 'Kelas baru', value: 21 },
  { label: 'Produk baru', value: 39 },
  { label: 'Forum baru', value: 18 },
];

export const roleBreakdown = [
  { label: 'Tenant', value: 680 },
  { label: 'Siswa', value: 420 },
  { label: 'Mentor', value: 124 },
  { label: 'Admin', value: 60 },
];

export const tenantRows: TableRow[] = [
  { name: 'Alya Rahman', email: 'alya@roompi.test', status: 'Active', meta: 'Tenant • 14 produk' },
  { name: 'Rama Nugraha', email: 'rama@roompi.test', status: 'Pending', meta: 'Mentor • 3 kelas' },
  { name: 'Citra Dewi', email: 'citra@roompi.test', status: 'Verified', meta: 'Tenant • 8 produk' },
  { name: 'Yoga Saputra', email: 'yoga@roompi.test', status: 'Review', meta: 'Siswa • 2 kelas aktif' },
];

export const forumRows: TableRow[] = [
  { name: 'Optimasi promo bundle UMKM', status: 'Hot', meta: '12 balasan • Alya Rahman' },
  { name: 'Checklist approval mentor baru', status: 'Admin', meta: '8 balasan • Tim Operasional' },
  { name: 'Vendor packaging untuk snack premium', status: 'Vendor', meta: '6 balasan • Riska Nur' },
  { name: 'Template SOP produksi mingguan', status: 'Normal', meta: '4 balasan • Bima Sakti' },
];

export const homeControllerSections: HomeControllerSection[] = [
  {
    title: 'Hero Banner',
    description: 'Menampilkan pesan utama platform dan CTA Masuk / Lihat Kelas.',
    status: 'Aktif',
  },
  {
    title: 'Statistik Platform',
    description: 'Menunjukkan tenant aktif, kelas berjalan, dan forum yang ramai.',
    status: 'Aktif',
  },
  {
    title: 'Produk Unggulan',
    description: 'Menyorot produk tenant binaan untuk landing publik.',
    status: 'Draft',
  },
  {
    title: 'FAQ & Newsletter',
    description: 'Mengarahkan pengunjung baru untuk mengenal flow platform.',
    status: 'Aktif',
  },
];

export const adminActivityFeed = [
  'Tenant Rasa Desa menambahkan produk baru: Keripik Pisang Latte.',
  'Mentor Nadia Putri menjadwalkan kelas Fotografi Produk batch April.',
  'Thread forum Vendor Packaging mendapat 5 balasan dalam 1 jam terakhir.',
  'Tim admin meninjau 4 akun tenant baru dari wilayah Jember Timur.',
];

export const adminSidebarLinks = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/home-controller', label: 'Home Controller', icon: ChartColumnBig },
  { to: '/admin/users', label: 'Manajemen User', icon: Users },
  { to: '/admin/forum', label: 'Forum', icon: Package },
];

