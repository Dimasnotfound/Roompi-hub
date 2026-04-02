import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  BookOpenCheck,
  BookOpenText,
  Bookmark,
  BookmarkCheck,
  Clock3,
  GraduationCap,
  Handshake,
  Heart,
  Megaphone,
  Palette,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Users,
  WalletCards,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { routes } from '../lib/routes';
import { useReveal } from '../hooks/useReveal';

type Mentor = {
  initials: string;
  bg: string;
  color?: string;
  name: string;
  role: string;
  classes: string;
  rating: string;
  students: string;
  delayClass?: string;
};

type ClassCard = {
  icon: LucideIcon;
  thumbClass: string;
  levelClass: string;
  levelLabel: string;
  priceClass: string;
  priceLabel: string;
  mentorInitials: string;
  mentorStyle: CSSProperties;
  mentorName: string;
  mentorRole: string;
  title: string;
  description: string;
  tags: string[];
  rating: string;
  duration: string;
  students: string;
  progress?: string;
  delayClass?: string;
};

type TopicChip = {
  icon: LucideIcon;
  label: string;
};

const mentors: Mentor[] = [
  { initials: 'RS', bg: 'var(--green)', name: 'Rina Setiawati', role: 'Brand Strategist - 12 thn exp', classes: '8', rating: '4.9', students: '1.2K' },
  { initials: 'AB', bg: '#5EAA67', name: 'Andi Baskoro', role: 'Digital Marketing Expert - 9 thn', classes: '12', rating: '4.8', students: '2.4K', delayClass: 'd1' },
  { initials: 'DK', bg: '#A8D49C', color: '#034B28', name: 'Dewi Kartika', role: 'Finance Consultant - 15 thn', classes: '6', rating: '4.9', students: '890', delayClass: 'd2' },
  { initials: 'YP', bg: '#6EB56B', name: 'Yusuf Pratama', role: 'Startup Founder - 8 thn', classes: '5', rating: '4.7', students: '640', delayClass: 'd3' },
];

const classCards: ClassCard[] = [
  {
    icon: Palette, thumbClass: 'kt1', levelClass: 'lv-pemula', levelLabel: 'Pemula', priceClass: 'price-free', priceLabel: 'GRATIS',
    mentorInitials: 'RS', mentorStyle: { background: 'var(--green)' }, mentorName: 'Rina Setiawati', mentorRole: 'Brand Strategist',
    title: 'Membangun Brand UMKM yang Kuat & Autentik', description: 'Pelajari cara membangun identitas brand yang memorable dan relevan untuk pasar Indonesia modern.',
    tags: ['Branding', 'UMKM', 'Identitas'], rating: '4.9', duration: '8 Jam', students: '1.2K', progress: '78%',
  },
  {
    icon: Megaphone, thumbClass: 'kt2', levelClass: 'lv-menengah', levelLabel: 'Menengah', priceClass: 'price-paid', priceLabel: 'Rp 149K',
    mentorInitials: 'AB', mentorStyle: { background: '#5EAA67' }, mentorName: 'Andi Baskoro', mentorRole: 'Digital Marketing',
    title: 'Social Media Marketing untuk Bisnis Lokal', description: 'Kuasai strategi konten TikTok, Instagram, dan marketplace untuk meningkatkan penjualan secara drastis.',
    tags: ['TikTok', 'Instagram', 'Konten'], rating: '4.8', duration: '12 Jam', students: '2.4K', progress: '60%', delayClass: 'd1',
  },
  {
    icon: WalletCards, thumbClass: 'kt3', levelClass: 'lv-lanjutan', levelLabel: 'Lanjutan', priceClass: 'price-paid', priceLabel: 'Rp 199K',
    mentorInitials: 'DK', mentorStyle: { background: '#A8D49C', color: '#034B28' }, mentorName: 'Dewi Kartika', mentorRole: 'Finance Consultant',
    title: 'Manajemen Keuangan & Akses Modal UMKM', description: 'Kelola arus kas, buat laporan keuangan, dan pelajari cara mengakses KUR serta investor angel.',
    tags: ['Keuangan', 'KUR', 'Investor'], rating: '4.9', duration: '10 Jam', students: '890', delayClass: 'd2',
  },
  {
    icon: Rocket, thumbClass: 'kt4', levelClass: 'lv-pemula', levelLabel: 'Pemula', priceClass: 'price-free', priceLabel: 'GRATIS',
    mentorInitials: 'YP', mentorStyle: { background: '#6EB56B' }, mentorName: 'Yusuf Pratama', mentorRole: 'Startup Founder',
    title: 'Validasi Ide Bisnis dengan Lean Startup', description: 'Uji ide bisnismu sebelum invest besar. Pelajari MVP, customer discovery, dan kapan harus pivot.',
    tags: ['Lean Startup', 'MVP', 'Validasi'], rating: '4.7', duration: '6 Jam', students: '640',
  },
  {
    icon: Handshake, thumbClass: 'kt5', levelClass: 'lv-menengah', levelLabel: 'Menengah', priceClass: 'price-paid', priceLabel: 'Rp 99K',
    mentorInitials: 'MF', mentorStyle: { background: '#1E7F3F' }, mentorName: 'Maya Fitriani', mentorRole: 'Business Developer',
    title: 'Negosiasi & Networking untuk Wirausahawan', description: 'Bangun relasi bisnis yang kuat dan kuasai seni negosiasi untuk deal yang menguntungkan kedua pihak.',
    tags: ['Negosiasi', 'Networking', 'Relasi'], rating: '4.8', duration: '7 Jam', students: '520', delayClass: 'd1',
  },
  {
    icon: Store, thumbClass: 'kt6', levelClass: 'lv-lanjutan', levelLabel: 'Lanjutan', priceClass: 'price-paid', priceLabel: 'Rp 249K',
    mentorInitials: 'SN', mentorStyle: { background: '#7BBE70', color: '#034B28' }, mentorName: 'Sinta Novita', mentorRole: 'E-Commerce Specialist',
    title: 'Jualan di Tokopedia, Shopee & TikTok Shop', description: 'Optimasi toko online, kelola iklan, dan tingkatkan konversi penjualan di semua marketplace utama.',
    tags: ['Shopee', 'Tokopedia', 'Ads'], rating: '4.9', duration: '14 Jam', students: '1.8K', delayClass: 'd2',
  },
  {
    icon: Search, thumbClass: 'kt7', levelClass: 'lv-pemula', levelLabel: 'Pemula', priceClass: 'price-free', priceLabel: 'GRATIS',
    mentorInitials: 'BK', mentorStyle: { background: '#2F9652' }, mentorName: 'Budi Kurniawan', mentorRole: 'Business Analyst',
    title: 'Riset Pasar Sederhana untuk UMKM Pemula', description: 'Pelajari cara memahami target pasar, kompetitor, dan peluang bisnis tanpa perlu data mahal.',
    tags: ['Riset Pasar', 'Kompetitor', 'Data'], rating: '4.6', duration: '5 Jam', students: '730',
  },
  {
    icon: Megaphone, thumbClass: 'kt8', levelClass: 'lv-menengah', levelLabel: 'Menengah', priceClass: 'price-paid', priceLabel: 'Rp 129K',
    mentorInitials: 'FP', mentorStyle: { background: '#4E9B59' }, mentorName: 'Fajar Putra', mentorRole: 'Growth Hacker',
    title: 'SEO & Google Ads untuk Bisnis Lokal', description: 'Tampil di halaman pertama Google dan optimalkan iklan berbayar untuk menarik pelanggan baru setiap hari.',
    tags: ['SEO', 'Google Ads', 'Traffic'], rating: '4.7', duration: '9 Jam', students: '580', delayClass: 'd1',
  },
  {
    icon: BadgeCheck, thumbClass: 'kt9', levelClass: 'lv-lanjutan', levelLabel: 'Lanjutan', priceClass: 'price-paid', priceLabel: 'Rp 299K',
    mentorInitials: 'LR', mentorStyle: { background: '#A8D49C', color: '#034B28' }, mentorName: 'Lilis Rahayu', mentorRole: 'Investor Relations',
    title: 'Cara Pitch ke Investor & Dapatkan Funding', description: 'Buat pitch deck yang memikat, pahami term sheet, dan kuasai teknik presentasi yang membuat investor tertarik.',
    tags: ['Pitching', 'Investor', 'Funding'], rating: '4.9', duration: '11 Jam', students: '320', delayClass: 'd2',
  },
];

const topicChips: TopicChip[] = [
  { icon: BookOpenText, label: 'Semua' },
  { icon: Palette, label: 'Branding' },
  { icon: Megaphone, label: 'Digital Marketing' },
  { icon: WalletCards, label: 'Keuangan' },
  { icon: Store, label: 'E-Commerce' },
  { icon: Users, label: 'Leadership' },
];

export function ClassesPage() {
  useDocumentTitle('Kelas - Roompi-Hub');
  useReveal();

  const [activeChip, setActiveChip] = useState(0);
  const [followingMentors, setFollowingMentors] = useState<boolean[]>(() => mentors.map(() => false));
  const [bookmarkedClasses, setBookmarkedClasses] = useState<boolean[]>(() => classCards.map(() => false));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <style>{classesStyles}</style>

      <nav>
        <Link to={routes.home} className="logo">Roompi-Hub <span className="logo-pill">Beta</span></Link>
        <ul className="nav-links">
          <li><Link to={routes.home}>Siswa Belajar</Link></li>
          <li><Link to={routes.products}>Produk</Link></li>
          <li><Link to={routes.forum}>Forum</Link></li>
          <li><Link to={routes.classes} className="active">Kelas</Link></li>
          <li><a href="#" className="nav-cta">Bergabung</a></li>
        </ul>
      </nav>

      <div className="page-hero">
        <div className="hero-wave" />
        <div className="page-hero-inner">
          <div>
            <div className="page-tag"><GraduationCap size={14} /> Kelas Kewirausahaan</div>
            <h1>Belajar dari<br /><em>Mentor Terbaik</em></h1>
            <p>Ratusan kelas dari mentor berpengalaman di bidang kewirausahaan, siap membantumu dari nol sampai sukses.</p>
          </div>
          <a href="#" className="become-mentor-btn"><BadgeCheck size={16} /> Jadi Mentor</a>
        </div>
      </div>

      <div className="bootcamp-banner reveal">
        <div>
          <div className="bb-tag"><Sparkles size={14} /> Program Unggulan</div>
          <h2>Bootcamp Wirausaha Muda<br />Roompi-Hub 2025</h2>
          <p>Program intensif 3 bulan bersama 10+ mentor terpilih. Dari ideasi, validasi, pitching investor, hingga launching produk nyata.</p>
          <div className="bb-actions">
            <button className="bb-btn" type="button"><BookOpenCheck size={16} /> Daftar Bootcamp</button>
            <button className="bb-btn-ghost" type="button">Pelajari Lebih</button>
          </div>
        </div>
        <div className="bb-info">
          <div className="bb-circle"><div className="bb-num">30</div><div className="bb-sub">Total Kursi</div></div>
          <div className="bb-label">8 kursi tersisa - Batch 3</div>
        </div>
      </div>

      <div className="kelas-wrap">
        <div className="kelas-filter">
          <span className="kf-label">Topik:</span>
          {topicChips.map((chip, index) => {
            const Icon = chip.icon;
            return (
              <button key={chip.label} type="button" className={`kf-chip ${activeChip === index ? 'active' : ''}`} onClick={() => setActiveChip(index)}>
                <Icon size={14} /> {chip.label}
              </button>
            );
          })}
          <select className="kf-level" defaultValue="Semua Level"><option>Semua Level</option><option>Pemula</option><option>Menengah</option><option>Lanjutan</option></select>
        </div>

        <div className="mentor-section">
          <div className="section-head">
            <h2><ShieldCheck size={22} /> Mentor Terverifikasi</h2>
            <a href="#" className="see-all">Lihat Semua Mentor</a>
          </div>
          <div className="mentor-grid">
            {mentors.map((mentor, index) => (
              <div key={mentor.name} className={`mentor-card reveal ${mentor.delayClass ?? ''}`.trim()}>
                <div className="mentor-avatar" style={{ background: mentor.bg, color: mentor.color ?? 'white' }}>
                  {mentor.initials}
                  <div className="mentor-verified"><BadgeCheck size={10} /></div>
                </div>
                <div className="mentor-name">{mentor.name}</div>
                <div className="mentor-role">{mentor.role}</div>
                <div className="mentor-stats">
                  <div><strong>{mentor.classes}</strong>Kelas</div>
                  <div><strong>{mentor.rating}</strong>Rating</div>
                  <div><strong>{mentor.students}</strong>Siswa</div>
                </div>
                <button
                  className="follow-btn"
                  type="button"
                  style={followingMentors[index] ? { background: 'var(--lime)' } : undefined}
                  onClick={() => setFollowingMentors((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value))}
                >
                  {followingMentors[index] ? 'Following' : '+ Follow'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="kelas-section">
          <div className="section-head">
            <h2><BookOpenText size={22} /> Semua Kelas</h2>
            <span style={{ fontSize: '13px', color: 'var(--muted)' }}><strong style={{ color: 'var(--dark)' }}>120+</strong> kelas tersedia</span>
          </div>
          <div className="kelas-grid">
            {classCards.map((item, index) => {
              const ClassIcon = item.icon;
              return (
                <div key={item.title} className={`kelas-card reveal ${item.delayClass ?? ''}`.trim()}>
                  <div className={`kelas-thumb ${item.thumbClass}`}>
                    <ClassIcon size={54} />
                    <span className={`kelas-level ${item.levelClass}`}>{item.levelLabel}</span>
                    <span className="kelas-bookmark" onClick={(event) => { event.stopPropagation(); setBookmarkedClasses((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value)); }}>
                      {bookmarkedClasses[index] ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                    </span>
                    <span className={`kelas-price ${item.priceClass}`}>{item.priceLabel}</span>
                  </div>
                  <div className="kelas-body">
                    <div className="kelas-mentor-row"><div className="km-av" style={item.mentorStyle}>{item.mentorInitials}</div><div className="km-info"><div className="km-name">{item.mentorName}</div><div className="km-role">{item.mentorRole}</div></div></div>
                    <div className="kelas-title">{item.title}</div>
                    <div className="kelas-desc">{item.description}</div>
                    <div className="kelas-tags">{item.tags.map((tag) => <span key={tag} className="ktag">{tag}</span>)}</div>
                    <div className="kelas-footer">
                      <div className="kelas-meta">
                        <span className="kelas-rating"><Star size={12} fill="currentColor" /> {item.rating}</span>
                        <span><Clock3 size={12} /> {item.duration}</span>
                        <span><Users size={12} /> {item.students}</span>
                      </div>
                      <button className="enroll-btn" type="button">Ikuti</button>
                    </div>
                    {item.progress ? <div className="progress-bar"><div className="progress-fill" style={{ width: item.progress }} /></div> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <footer>
        <div className="footer-bottom">
          <span>(c) 2025 Roompi-Hub - <Link to={routes.home}>Beranda</Link></span>
          <span>Made with <Heart size={14} style={{ verticalAlign: 'text-bottom' }} /> for UMKM Indonesia</span>
        </div>
      </footer>
    </>
  );
}

const classesStyles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,700&display=swap');
:root {
  --lime:#7BBE70; --lime2:#A8D49C; --lime3:#C6E1BD;
  --green:#4AAD5A; --green2:#1E7F3F; --green3:#055F32;
  --dark:#034B28; --dark2:#02391E; --mid:#136A37;
  --text:#163623; --muted:#58745E; --white:#FFFFFF;
  --off:#EEF3EC; --r:16px; --rlg:24px; --rxl:36px;
  --gold:#4AAD5A;
}
* { box-sizing: border-box; }
body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--off); color: var(--text); }
nav { position: fixed; top: 0; left: 0; right: 0; z-index: 999; display: flex; align-items: center; justify-content: space-between; padding: 0 48px; height: 68px; background: rgba(238,243,236,0.92); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(74,173,90,0.1); box-shadow: 0 2px 30px rgba(10,26,15,0.06); }
.logo { font-family: 'Fraunces', serif; font-weight: 900; font-size: 21px; color: var(--dark); text-decoration: none; display: flex; align-items: center; gap: 10px; }
.logo-pill { background: var(--lime); color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; padding: 3px 8px; border-radius: 100px; }
.nav-links { display: flex; align-items: center; gap: 4px; list-style: none; }
.nav-links a { font-size: 14px; font-weight: 600; color: var(--muted); text-decoration: none; padding: 8px 16px; border-radius: 100px; transition: all .2s; }
.nav-links a:hover, .nav-links a.active { color: var(--dark); background: rgba(123,190,112,0.2); }
.nav-links a.active { color: var(--green2); }
.nav-cta { background: var(--lime) !important; color: var(--dark) !important; font-weight: 700 !important; }
.page-hero {
  padding: 120px 60px 0;
  background: var(--off);
  position: relative; overflow: hidden;
  min-height: 340px;
  display: flex; align-items: flex-end;
}
.hero-wave { position: absolute; bottom: 0; left: 0; right: 0; height: 80px; background: white; clip-path: ellipse(55% 100% at 50% 100%); }
.page-hero::before { content: ''; position: absolute; top: 40px; left: 60px; width: 400px; height: 400px; border-radius: 50%; background: radial-gradient(circle, rgba(123,190,112,0.25), transparent 65%); }
.page-hero-inner { position: relative; z-index: 1; width: 100%; display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 24px; padding-bottom: 60px; }
.page-tag { display: inline-flex; align-items: center; gap: 6px; background: rgba(74,173,90,0.12); color: var(--green); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 5px 12px; border-radius: 100px; margin-bottom: 16px; }
.page-hero h1 { font-family: 'Fraunces', serif; font-weight: 900; font-size: clamp(34px, 4vw, 54px); letter-spacing: -2px; line-height: 1.08; color: var(--dark); margin-bottom: 14px; }
.page-hero h1 em { color: var(--green); font-style: italic; }
.page-hero p { font-size: 15px; color: var(--muted); max-width: 460px; line-height: 1.7; }
.become-mentor-btn { background: var(--dark); color: white; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; padding: 12px 24px; border-radius: 100px; text-decoration: none; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: all .3s; white-space: nowrap; }
.become-mentor-btn:hover { background: var(--mid); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(10,26,15,0.2); }
.bootcamp-banner { background: var(--dark); margin: 0 60px 48px; border-radius: var(--rxl); display: grid; grid-template-columns: 1fr auto; gap: 40px; padding: 44px 52px; position: relative; overflow: hidden; align-items: center; }
.bootcamp-banner::before { content: ''; position: absolute; top: -80px; right: 80px; width: 350px; height: 350px; border-radius: 50%; background: radial-gradient(circle, rgba(123,190,112,0.1), transparent 70%); }
.bootcamp-banner::after { content: ''; position: absolute; bottom: -60px; left: -40px; width: 200px; height: 200px; border-radius: 50%; background: radial-gradient(circle, rgba(74,173,90,0.08), transparent 70%); }
.bb-tag { display: inline-flex; align-items: center; gap: 6px; background: rgba(123,190,112,0.12); color: var(--lime); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 5px 12px; border-radius: 100px; margin-bottom: 14px; }
.bootcamp-banner h2 { font-family: 'Fraunces', serif; font-weight: 900; font-size: 30px; letter-spacing: -1px; color: white; margin-bottom: 12px; line-height: 1.2; position: relative; }
.bootcamp-banner p { color: rgba(198,225,189,0.5); font-size: 14px; line-height: 1.7; max-width: 480px; margin-bottom: 24px; position: relative; }
.bb-actions { display: flex; gap: 12px; position: relative; }
.bb-btn, .bb-btn-ghost { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; padding: 11px 24px; border-radius: 100px; border: none; cursor: pointer; transition: all .3s; display: inline-flex; align-items: center; gap: 8px; }
.bb-btn { background: var(--lime); color: var(--dark); }
.bb-btn:hover { background: var(--lime2); transform: translateY(-2px); }
.bb-btn-ghost { background: rgba(255,255,255,0.07); color: white; border: 1px solid rgba(255,255,255,0.15); }
.bb-btn-ghost:hover { background: rgba(255,255,255,0.12); }
.bb-info { position: relative; text-align: center; }
.bb-circle { width: 160px; height: 160px; border-radius: 50%; border: 2px solid rgba(123,190,112,0.15); display: flex; flex-direction: column; align-items: center; justify-content: center; }
.bb-num { font-family: 'Fraunces', serif; font-size: 42px; font-weight: 900; color: var(--lime); }
.bb-sub { font-size: 12px; color: rgba(198,225,189,0.45); }
.bb-label { font-size: 13px; color: rgba(198,225,189,0.55); margin-top: 10px; }
.kelas-wrap { padding: 0 60px 60px; }
.kelas-filter { display: flex; gap: 8px; margin-bottom: 32px; flex-wrap: wrap; align-items: center; }
.kf-label { font-size: 13px; font-weight: 600; color: var(--muted); }
.kf-chip { padding: 8px 18px; border-radius: 100px; font-size: 13px; font-weight: 600; border: 1.5px solid rgba(74,173,90,0.15); color: var(--muted); background: white; cursor: pointer; transition: all .2s; display: inline-flex; align-items: center; gap: 6px; }
.kf-chip:hover, .kf-chip.active { background: var(--lime); color: var(--dark); border-color: var(--lime); }
.kf-level { padding: 8px 18px; border-radius: 100px; font-size: 13px; font-weight: 600; border: 1.5px solid rgba(74,173,90,0.15); color: var(--muted); background: white; cursor: pointer; transition: all .2s; margin-left: auto; }
.kf-level:hover { border-color: var(--green); }
.mentor-section { margin-bottom: 48px; }
.section-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 24px; }
.section-head h2 { font-family: 'Fraunces', serif; font-size: 26px; font-weight: 900; letter-spacing: -0.8px; color: var(--dark); display: inline-flex; align-items: center; gap: 10px; }
.see-all { font-size: 13px; font-weight: 700; color: var(--green); text-decoration: none; }
.mentor-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.mentor-card { background: white; border: 1px solid rgba(74,173,90,0.1); border-radius: var(--rlg); padding: 24px; text-align: center; transition: all .3s; cursor: pointer; }
.mentor-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(10,26,15,0.1); border-color: rgba(123,190,112,0.3); }
.mentor-avatar { width: 72px; height: 72px; border-radius: 20px; margin: 0 auto 14px; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 800; color: white; position: relative; }
.mentor-verified { position: absolute; bottom: -4px; right: -4px; width: 22px; height: 22px; background: var(--lime); border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center; }
.mentor-name { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 700; color: var(--dark); margin-bottom: 4px; }
.mentor-role { font-size: 12px; color: var(--muted); margin-bottom: 14px; }
.mentor-stats { display: flex; justify-content: center; gap: 16px; font-size: 12px; color: var(--muted); border-top: 1px solid rgba(74,173,90,0.08); padding-top: 12px; }
.mentor-stats strong { color: var(--dark); display: block; font-family: 'Fraunces', serif; font-size: 15px; font-weight: 700; }
.follow-btn { margin-top: 14px; width: 100%; background: var(--off); color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 12px; padding: 8px; border-radius: 100px; border: none; cursor: pointer; transition: all .2s; }
.follow-btn:hover { background: var(--lime); }
.kelas-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.kelas-card { background: white; border-radius: var(--rxl); overflow: hidden; border: 1px solid rgba(74,173,90,0.1); transition: all .35s; cursor: pointer; }
.kelas-card:hover { transform: translateY(-6px); box-shadow: 0 24px 56px rgba(10,26,15,0.12); border-color: rgba(123,190,112,0.35); }
.kelas-thumb { height: 196px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
.kt1 { background: linear-gradient(145deg, #054924, #228041); }
.kt2 { background: linear-gradient(145deg, #02391E, #4AAD5A); }
.kt3 { background: linear-gradient(145deg, #034223, #7BBE70); }
.kt4 { background: linear-gradient(145deg, #0D5B2E, #1E7F3F); }
.kt5 { background: linear-gradient(145deg, #0F6333, #67B66A); }
.kt6 { background: linear-gradient(145deg, #02381D, #4AAD5A); }
.kt7 { background: linear-gradient(145deg, #0C552C, #7BBE70); }
.kt8 { background: linear-gradient(145deg, #034B28, #1E7F3F); }
.kt9 { background: linear-gradient(145deg, #02361C, #4AAD5A); }
.kelas-thumb::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.35) 100%); }
.kelas-thumb svg { position: relative; z-index: 1; color: white; }
.kelas-level { position: absolute; top: 14px; left: 14px; z-index: 1; font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 4px 10px; border-radius: 100px; }
.lv-pemula { background: var(--lime); color: var(--dark); }
.lv-menengah { background: rgba(255,255,255,0.2); color: white; backdrop-filter: blur(4px); }
.lv-lanjutan { background: rgba(10,26,15,0.6); color: var(--lime); backdrop-filter: blur(4px); }
.kelas-price { position: absolute; bottom: 14px; right: 14px; z-index: 1; font-family: 'Fraunces', serif; font-size: 16px; font-weight: 900; }
.price-free { color: var(--lime); }
.price-paid { color: white; }
.kelas-bookmark { position: absolute; top: 14px; right: 14px; z-index: 1; width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.15); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background .2s; color: white; }
.kelas-bookmark:hover { background: rgba(255,255,255,0.3); }
.kelas-body { padding: 20px 22px 22px; }
.kelas-mentor-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
.km-av { width: 30px; height: 30px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; color: white; flex-shrink: 0; }
.km-info { flex: 1; min-width: 0; }
.km-name { font-size: 12px; font-weight: 700; color: var(--green2); }
.km-role { font-size: 10px; color: var(--muted); }
.kelas-title { font-family: 'Fraunces', serif; font-size: 17px; font-weight: 700; color: var(--dark); margin-bottom: 8px; line-height: 1.3; }
.kelas-desc { font-size: 13px; color: var(--muted); line-height: 1.55; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.kelas-tags { display: flex; gap: 6px; margin-bottom: 14px; flex-wrap: wrap; }
.ktag { font-size: 10px; font-weight: 600; padding: 3px 9px; border-radius: 100px; background: var(--lime3); color: var(--green3); }
.kelas-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid rgba(74,173,90,0.08); }
.kelas-meta { display: flex; gap: 10px; font-size: 12px; color: var(--muted); }
.kelas-meta span { display: flex; align-items: center; gap: 4px; }
.kelas-rating { color: var(--gold); }
.enroll-btn { background: var(--lime); color: var(--dark); font-size: 12px; font-weight: 700; padding: 8px 18px; border-radius: 100px; border: none; cursor: pointer; transition: all .25s; }
.enroll-btn:hover { background: var(--lime2); transform: scale(1.04); }
.progress-bar { height: 4px; background: rgba(74,173,90,0.1); border-radius: 2px; margin-top: 10px; }
.progress-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg, var(--lime), var(--green)); }
footer { background: var(--dark); padding: 40px 60px; }
.footer-bottom { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: rgba(198,225,189,0.25); }
.footer-bottom a { color: var(--lime); text-decoration: none; }
.reveal { opacity: 0; transform: translateY(22px); transition: opacity .6s ease, transform .6s ease; }
.reveal.in { opacity: 1; transform: translateY(0); }
.d1 { transition-delay: .08s; } .d2 { transition-delay: .16s; } .d3 { transition-delay: .24s; } .d4 { transition-delay: .32s; }
::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: var(--off); } ::-webkit-scrollbar-thumb { background: var(--lime); border-radius: 3px; }
@media (max-width: 1100px) { .mentor-grid, .kelas-grid, .bootcamp-banner { grid-template-columns: 1fr; } }
@media (max-width: 720px) { nav, .page-hero, .kelas-wrap, footer { padding-left: 18px; padding-right: 18px; } .nav-links { display: none; } .section-head { flex-direction: column; align-items: flex-start; gap: 12px; } }
`;


