import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  Award,
  BookOpenText,
  FileText,
  FlaskConical,
  GraduationCap,
  Handshake,
  Heart,
  MessageSquareText,
  Rocket,
  ShoppingBag,
  Sparkles,
  Star,
  UploadCloud,
  Users,
} from 'lucide-react';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { routes } from '../lib/routes';
import { useReveal } from '../hooks/useReveal';

type FeatureCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  label: string;
  delayClass: string;
};

type AboutCard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const statTargets = [340, 120, 2400, 48] as const;
const statSuffixes = ['+', '+', 'K', ''] as const;

const featureCards: FeatureCard[] = [
  {
    icon: ShoppingBag,
    title: 'Marketplace Produk',
    description:
      'Upload dan promosikan produk bisnis kamu kepada seluruh komunitas. Temukan pembeli, reseller, dan mitra kolaborasi.',
    href: routes.products,
    label: 'Lihat Produk',
    delayClass: '',
  },
  {
    icon: MessageSquareText,
    title: 'Forum Diskusi',
    description:
      'Ruang terbuka untuk berbagi pengalaman, bertanya, dan berdiskusi tentang dunia kewirausahaan bersama sesama member.',
    href: routes.forum,
    label: 'Masuk Forum',
    delayClass: 'reveal-delay-1',
  },
  {
    icon: GraduationCap,
    title: 'Kelas Kewirausahaan',
    description:
      'Ikuti kelas dari mentor berpengalaman. Dari branding, keuangan, hingga strategi digital marketing untuk bisnis kamu.',
    href: routes.classes,
    label: 'Lihat Kelas',
    delayClass: 'reveal-delay-2',
  },
];

const aboutCards: AboutCard[] = [
  { icon: Handshake, title: 'Kolaborasi', description: 'Jaringan antar tenant dan mentor yang kuat' },
  { icon: FlaskConical, title: 'Berbasis Riset', description: 'Dikembangkan dari penelitian ilmiah' },
  { icon: Users, title: 'Komunitas', description: 'Ekosistem yang terus berkembang' },
  { icon: Rocket, title: 'Impact Nyata', description: 'Mendorong pertumbuhan UMKM' },
];

export function HomePage() {
  useDocumentTitle('Roompi-Hub - Platform Kolaborasi Tenant, Mentor & Kelas');
  useReveal();

  const statsRowRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroImage, setHeroImage] = useState<string>('');
  const [statValues, setStatValues] = useState([0, 0, 0, 0]);
  const [countStarted, setCountStarted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const target = statsRowRef.current;
    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting) {
          return;
        }

        setCountStarted(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!countStarted) {
      return;
    }

    const duration = 1500;
    let startTime: number | null = null;
    let frameId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValues = statTargets.map((target) => Math.floor(target * eased));
      setStatValues(nextValues as number[]);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [countStarted]);

  const displayStats = useMemo(
    () => [
      `${statValues[0]}${statSuffixes[0]}`,
      `${statValues[1]}${statSuffixes[1]}`,
      `${(statValues[2] / 1000).toFixed(1)}${statSuffixes[2]}`,
      `${statValues[3]}${statSuffixes[3]}`,
    ],
    [statValues],
  );

  const handleHeroImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      setHeroImage(String(loadEvent.target?.result ?? ''));
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <style>{homeStyles}</style>

      <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
        <Link to={routes.home} className="logo">
          Roompi-Hub <span className="logo-pill">Beta</span>
        </Link>
        <ul className="nav-links">
          <li><Link to={routes.home} className="active">Siswa Belajar</Link></li>
          <li><Link to={routes.products}>Produk</Link></li>
          <li><Link to={routes.forum}>Forum</Link></li>
          <li><Link to={routes.classes}>Kelas</Link></li>
          <li><a href="#" className="nav-cta">Bergabung</a></li>
        </ul>
      </nav>

      <section id="home">
        <div className="hero-bg-shape hbs1" />
        <div className="hero-bg-shape hbs2" />

        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />Platform Kolaborasi UMKM Indonesia
          </div>
          <h1>
            Satu Platform untuk
            <br />
            <span className="accent">Tumbuh</span> Bersama
          </h1>
          <p className="hero-desc">
            Tempat tenant berbagi produk, mentor berbagi ilmu, dan komunitas berdiskusi untuk mendorong
            kewirausahaan Indonesia yang lebih maju.
          </p>
          <div className="hero-actions">
            <Link to={routes.classes} className="btn-primary">
              <GraduationCap size={18} /> Mulai Belajar
            </Link>
            <Link to={routes.products} className="btn-outline">
              Jelajahi Produk <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-badge-float hbf1">
            <div className="hbf-icon"><Award size={22} /></div>
            <div className="hbf-text">
              <strong>Top Mentor</strong>
              <span>48 mentor aktif</span>
            </div>
          </div>
          <div className="hero-badge-float hbf2">
            <div className="hbf-icon"><Star size={22} /></div>
            <div className="hbf-text">
              <strong>4.9 Rating</strong>
              <span>Dari 1.2k ulasan</span>
            </div>
          </div>

          <div className={`hero-image-slot ${heroImage ? 'has-image' : ''}`} id="heroSlot">
            <input type="file" accept="image/*" id="heroFileInput" onChange={handleHeroImage} />
            <img className={`slot-preview ${heroImage ? 'visible' : ''}`} id="slotPreview" src={heroImage} alt="Hero" />
            {!heroImage ? (
              <div className="slot-placeholder" id="slotPlaceholder">
                <div className="slot-icon"><UploadCloud size={30} /></div>
                <div className="slot-title">Upload Gambar Hero</div>
                <div className="slot-hint">
                  Klik atau drag &amp; drop gambar
                  <br />
                  untuk mengganti area ini
                </div>
                <div className="slot-tag">PNG / JPG / WEBP</div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <div className="stats-row" ref={statsRowRef}>
        <div className="stat-box reveal">
          <div className="stat-icon"><Users size={18} /></div>
          <div className="stat-number">{displayStats[0]}</div>
          <div className="stat-label">Tenant Aktif</div>
          <div className="stat-sub">Bergabung bulan ini</div>
        </div>
        <div className="stat-box reveal reveal-delay-1">
          <div className="stat-icon"><GraduationCap size={18} /></div>
          <div className="stat-number">{displayStats[1]}</div>
          <div className="stat-label">Kelas Berjalan</div>
          <div className="stat-sub">Dari berbagai bidang</div>
        </div>
        <div className="stat-box reveal reveal-delay-2">
          <div className="stat-icon"><MessageSquareText size={18} /></div>
          <div className="stat-number">{displayStats[2]}</div>
          <div className="stat-label">Forum Diskusi</div>
          <div className="stat-sub">Topik aktif hari ini</div>
        </div>
        <div className="stat-box reveal reveal-delay-3">
          <div className="stat-icon"><Award size={18} /></div>
          <div className="stat-number">{displayStats[3]}</div>
          <div className="stat-label">Mentor Terverifikasi</div>
          <div className="stat-sub">Pakar di bidangnya</div>
        </div>
      </div>

      <div className="section-wrap bg-off" style={{ paddingTop: 0 }}>
        <div className="section-tag"><Sparkles size={14} /> Fitur Platform</div>
        <h2 className="section-h">
          Semua yang Kamu
          <br />
          Butuhkan Ada di Sini
        </h2>
        <p className="section-sub">
          Roompi-Hub menyatukan ekosistem kewirausahaan - dari showcase produk, ruang diskusi, hingga kelas
          bersama mentor terbaik.
        </p>

        <div className="features-grid">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className={`feat-card reveal ${card.delayClass}`.trim()}>
                <div className="feat-icon"><Icon size={24} /></div>
                <div className="feat-title">{card.title}</div>
                <div className="feat-desc">{card.description}</div>
                <Link to={card.href} className="feat-link">
                  {card.label} <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <div className="about-strip reveal">
        <div>
          <div className="section-tag" style={{ background: 'rgba(123,190,112,0.1)', color: 'var(--lime)' }}>
            <BookOpenText size={14} /> Tentang Kami
          </div>
          <h2 className="section-h light">
            Dibangun dari Riset
            <br />
            untuk Komunitas Nyata
          </h2>
          <p>
            Roompi-Hub lahir dari penelitian akademik tentang kebutuhan inkubator bisnis digital yang
            menghubungkan tenant, mentor, dan sumber daya kewirausahaan.
          </p>
          <ul className="about-list">
            <li>Kolaborasi tenant &amp; mentor secara langsung</li>
            <li>Berbasis riset ilmiah terpublikasi</li>
            <li>Mendukung UMKM lokal Indonesia</li>
            <li>Komunitas tumbuh bersama</li>
          </ul>
          <a
            href="https://jurnal.itsm.ac.id/index.php/jpm/article/view/1232"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            style={{ width: 'fit-content' }}
          >
            <FileText size={18} /> Publikasi Ilmiah <ArrowRight size={16} />
          </a>
        </div>
        <div className="about-visual-grid">
          {aboutCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="avc">
                <div className="avc-emoji"><Icon size={28} /></div>
                <div className="avc-t">{card.title}</div>
                <div className="avc-d">{card.description}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="cta-wrap reveal">
        <h2>Siap Bergabung?</h2>
        <p>Daftar gratis dan mulai perjalanan kewirausahaan bersama ratusan member Roompi-Hub.</p>
        <div className="cta-actions">
          <a href="#" className="btn-dark">
            <Rocket size={18} /> Daftar Sekarang
          </a>
            <Link to={routes.classes} className="btn-ghost-dark">
            Jelajahi Kelas <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <footer>
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              Roompi-Hub <span className="fp">Beta</span>
            </div>
            <div className="footer-desc">
              Platform kolaborasi digital untuk tenant, mentor, dan kelas kewirausahaan Indonesia.
            </div>
          </div>
          <div className="footer-col">
            <h5>Platform</h5>
            <ul>
              <li><Link to={routes.home}>Beranda</Link></li>
              <li><Link to={routes.products}>Produk</Link></li>
              <li><Link to={routes.forum}>Forum</Link></li>
              <li><Link to={routes.classes}>Kelas</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Komunitas</h5>
            <ul>
              <li><a href="#">Jadilah Mentor</a></li>
              <li><a href="#">Daftar Tenant</a></li>
              <li><a href="#">Bootcamp</a></li>
              <li><a href="#">Partner</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Info</h5>
            <ul>
              <li><a href="https://jurnal.itsm.ac.id/index.php/jpm/article/view/1232" target="_blank" rel="noreferrer">Publikasi</a></li>
              <li><a href="#">Tentang</a></li>
              <li><a href="#">Privasi</a></li>
              <li><a href="#">Kontak</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            (c) 2025 Roompi-Hub - Dari{' '}
            <a href="https://jurnal.itsm.ac.id/index.php/jpm/article/view/1232" target="_blank" rel="noreferrer">
              JPM ITSM
            </a>
          </span>
          <span>Made with <Heart size={14} style={{ verticalAlign: 'text-bottom' }} /> for UMKM Indonesia</span>
        </div>
      </footer>
    </>
  );
}

const homeStyles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,700&display=swap');
:root {
  --lime: #7BBE70;
  --lime2: #A8D49C;
  --lime3: #C6E1BD;
  --green: #4AAD5A;
  --green2: #1E7F3F;
  --green3: #055F32;
  --dark: #034B28;
  --dark2: #02391E;
  --mid: #136A37;
  --text: #163623;
  --muted: #58745E;
  --white: #FFFFFF;
  --off: #EEF3EC;
  --border: rgba(123,190,112,0.15);
  --r: 16px;
  --rlg: 24px;
  --rxl: 36px;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; font-size: 16px; }
body {
  font-family: 'Plus Jakarta Sans', sans-serif;
  background: var(--off);
  color: var(--text);
  overflow-x: hidden;
}
nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 999;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 48px;
  height: 68px;
  background: rgba(238,243,236,0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(74,173,90,0.1);
  transition: box-shadow .3s;
}
nav.scrolled { box-shadow: 0 2px 40px rgba(10,26,15,0.08); }
.logo {
  font-family: 'Fraunces', serif;
  font-weight: 900;
  font-size: 21px;
  color: var(--dark);
  text-decoration: none;
  display: flex; align-items: center; gap: 10px;
  letter-spacing: -0.3px;
}
.logo-pill {
  background: var(--lime);
  color: var(--dark);
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 100px;
}
.nav-links { display: flex; align-items: center; gap: 4px; list-style: none; }
.nav-links a {
  font-size: 14px; font-weight: 600;
  color: var(--muted);
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 100px;
  transition: all .2s;
}
.nav-links a:hover, .nav-links a.active { color: var(--dark); background: rgba(123,190,112,0.2); }
.nav-links a.active { color: var(--green2); }
.nav-cta {
  background: var(--lime) !important;
  color: var(--dark) !important;
  font-weight: 700 !important;
  transition: all .25s !important;
}
.nav-cta:hover { background: var(--lime2) !important; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(123,190,112,0.4) !important; }
#home {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  padding-top: 68px;
  position: relative;
  overflow: hidden;
}
.hero-left {
  padding: 80px 60px 80px 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
}
.hero-bg-shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
}
.hbs1 { width: 500px; height: 500px; background: rgba(123,190,112,0.18); top: -100px; left: -200px; animation: drift 10s ease-in-out infinite alternate; }
.hbs2 { width: 300px; height: 300px; background: rgba(74,173,90,0.12); bottom: 0; right: 0; animation: drift 13s ease-in-out infinite alternate-reverse; }
@keyframes drift { from { transform: translate(0,0); } to { transform: translate(30px, -40px); } }
.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--lime);
  color: var(--dark);
  font-size: 12px; font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 100px;
  width: fit-content;
  margin-bottom: 28px;
  animation: fadeSlide .6s ease both;
}
.eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green2); }
h1 {
  font-family: 'Fraunces', serif;
  font-weight: 900;
  font-size: clamp(40px, 4.5vw, 62px);
  line-height: 1.05;
  letter-spacing: -2px;
  color: var(--dark);
  margin-bottom: 22px;
  animation: fadeSlide .65s .1s ease both;
}
h1 .accent { color: var(--green); font-style: italic; }
.hero-desc {
  font-size: 16px;
  line-height: 1.75;
  color: var(--muted);
  font-weight: 400;
  max-width: 460px;
  margin-bottom: 38px;
  animation: fadeSlide .7s .2s ease both;
}
.hero-actions {
  display: flex; gap: 12px; flex-wrap: wrap;
  animation: fadeSlide .75s .3s ease both;
}
.btn-primary, .btn-outline, .btn-dark, .btn-ghost-dark {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700; font-size: 15px;
  padding: 13px 28px;
  border-radius: 100px;
  text-decoration: none;
  display: inline-flex; align-items: center; gap: 8px;
  transition: all .3s;
}
.btn-primary {
  background: var(--lime);
  color: var(--dark);
  border: none; cursor: pointer;
}
.btn-primary:hover { background: var(--lime2); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(123,190,112,0.45); }
.btn-outline {
  background: transparent;
  color: var(--dark);
  border: 2px solid rgba(10,26,15,0.15);
  cursor: pointer;
}
.btn-outline:hover { border-color: var(--green); background: rgba(74,173,90,0.06); transform: translateY(-2px); }
.hero-right {
  position: relative;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(145deg, #E3EFDF 0%, #C6E1BD 100%);
  overflow: hidden;
}
.hero-right::before {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(circle at 70% 30%, rgba(123,190,112,0.25) 0%, transparent 60%),
    radial-gradient(circle at 20% 80%, rgba(74,173,90,0.15) 0%, transparent 50%);
}
.hero-image-slot {
  position: relative; z-index: 1;
  width: calc(100% - 80px);
  max-width: 520px;
  aspect-ratio: 4/3;
  border-radius: var(--rxl);
  border: 2.5px dashed rgba(74,173,90,0.35);
  background: rgba(255,255,255,0.6);
  backdrop-filter: blur(10px);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 14px;
  cursor: pointer;
  transition: all .3s;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(10,26,15,0.10);
}
.hero-image-slot:hover { border-color: var(--green); background: rgba(255,255,255,0.75); transform: scale(1.01); }
.hero-image-slot.has-image { border-style: solid; border-color: transparent; }
.slot-preview {
  width: 100%; height: 100%;
  object-fit: cover;
  border-radius: calc(var(--rxl) - 2px);
  display: none;
}
.slot-preview.visible { display: block; }
.slot-placeholder {
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  padding: 40px;
  text-align: center;
  pointer-events: none;
}
.slot-icon {
  width: 64px; height: 64px;
  border-radius: 20px;
  background: rgba(74,173,90,0.12);
  display: flex; align-items: center; justify-content: center;
}
.slot-title { font-weight: 700; font-size: 17px; color: var(--dark); }
.slot-hint { font-size: 13px; color: var(--muted); line-height: 1.5; }
.slot-tag {
  background: var(--lime);
  color: var(--dark);
  font-size: 11px; font-weight: 700;
  padding: 4px 12px;
  border-radius: 100px;
  letter-spacing: 0.04em;
}
.hero-image-slot input[type='file'] {
  position: absolute; inset: 0;
  opacity: 0; cursor: pointer;
  width: 100%; height: 100%;
}
.hero-badge-float {
  position: absolute; z-index: 2;
  background: white;
  border-radius: var(--r);
  padding: 12px 16px;
  box-shadow: 0 8px 32px rgba(10,26,15,0.12);
  display: flex; align-items: center; gap: 10px;
  animation: floatBadge 4s ease-in-out infinite alternate;
}
.hbf1 { top: 80px; left: 30px; animation-delay: 0s; }
.hbf2 { bottom: 80px; right: 30px; animation-delay: 2s; }
@keyframes floatBadge { from { transform: translateY(0); } to { transform: translateY(-10px); } }
.hbf-icon { display: inline-flex; align-items: center; justify-content: center; }
.hbf-text strong { display: block; font-size: 15px; font-weight: 800; color: var(--dark); }
.hbf-text span { font-size: 11px; color: var(--muted); }
.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 0 60px;
  margin-top: -28px;
  position: relative;
  z-index: 10;
  margin-bottom: 80px;
}
.stat-box {
  background: var(--dark);
  border-radius: var(--rlg);
  padding: 28px 24px;
  display: flex; flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  position: relative;
  overflow: hidden;
  transition: transform .3s;
  cursor: default;
}
.stat-box::before {
  content: '';
  position: absolute;
  top: -30px; right: -30px;
  width: 100px; height: 100px;
  border-radius: 50%;
  background: rgba(123,190,112,0.08);
}
.stat-box:hover { transform: translateY(-4px); }
.stat-icon {
  width: 40px; height: 40px;
  border-radius: 12px;
  background: rgba(123,190,112,0.12);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 4px;
}
.stat-number {
  font-family: 'Fraunces', serif;
  font-weight: 900;
  font-size: 38px;
  color: var(--lime);
  letter-spacing: -1.5px;
  line-height: 1;
}
.stat-label {
  font-size: 13px;
  font-weight: 500;
  color: rgba(198,225,189,0.6);
  line-height: 1.4;
}
.stat-sub {
  font-size: 11px;
  color: rgba(123,190,112,0.35);
  font-weight: 400;
}
.section-wrap { padding: 80px 60px; }
.section-wrap.bg-off { background: var(--off); }
.section-tag {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 11px; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: var(--green);
  background: rgba(74,173,90,0.1);
  padding: 5px 12px;
  border-radius: 100px;
  margin-bottom: 18px;
}
h2.section-h {
  font-family: 'Fraunces', serif;
  font-weight: 900;
  font-size: clamp(30px, 3.5vw, 46px);
  letter-spacing: -1.5px;
  line-height: 1.1;
  color: var(--dark);
  margin-bottom: 14px;
}
h2.section-h.light { color: white; }
.section-sub {
  font-size: 16px; line-height: 1.7;
  color: var(--muted);
  max-width: 480px;
  font-weight: 400;
  margin-bottom: 52px;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.feat-card {
  background: white;
  border: 1px solid rgba(74,173,90,0.1);
  border-radius: var(--rlg);
  padding: 32px;
  transition: all .3s;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.feat-card::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--lime), var(--green));
  transform: scaleX(0); transform-origin: left;
  transition: transform .35s;
}
.feat-card:hover::after { transform: scaleX(1); }
.feat-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(10,26,15,0.1); border-color: rgba(74,173,90,0.2); }
.feat-icon {
  width: 52px; height: 52px;
  border-radius: 16px;
  background: var(--lime3);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 20px;
}
.feat-icon svg, .avc-emoji svg, .hbf-icon svg, .slot-icon svg, .stat-icon svg { flex-shrink: 0; }
.feat-title {
  font-family: 'Fraunces', serif;
  font-size: 20px; font-weight: 700;
  color: var(--dark);
  margin-bottom: 10px;
}
.feat-desc { font-size: 14px; color: var(--muted); line-height: 1.65; margin-bottom: 20px; }
.feat-link {
  font-size: 13px; font-weight: 700;
  color: var(--green); text-decoration: none;
  display: inline-flex; align-items: center; gap: 6px;
}
.about-strip {
  background: var(--dark);
  border-radius: var(--rxl);
  margin: 0 60px 80px;
  padding: 64px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  position: relative;
  overflow: hidden;
}
.about-strip::before {
  content: '';
  position: absolute;
  top: -80px; right: 40px;
  width: 300px; height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(123,190,112,0.12), transparent 70%);
}
.about-strip h2 { color: white; letter-spacing: -1.5px; }
.about-strip p { font-size: 15px; color: rgba(198,225,189,0.55); line-height: 1.8; font-weight: 300; margin-bottom: 12px; }
.about-list {
  display: flex; flex-direction: column; gap: 10px;
  margin: 24px 0;
}
.about-list li {
  list-style: none;
  display: flex; align-items: center; gap: 10px;
  font-size: 14px; font-weight: 500;
  color: rgba(198,225,189,0.75);
}
.about-list li::before {
  content: '';
  width: 20px; height: 20px;
  border-radius: 50%;
  background: rgba(123,190,112,0.15);
  border: 1.5px solid rgba(123,190,112,0.3);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  background-image: url("data:image/svg+xml,%3Csvg width='10' height='8' viewBox='0 0 10 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 4L3.5 6.5L9 1' stroke='%237BBE70' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
}
.about-visual-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.avc {
  border-radius: var(--rlg);
  padding: 24px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(123,190,112,0.1);
  transition: transform .3s;
}
.avc:hover { transform: translateY(-4px); background: rgba(255,255,255,0.07); }
.avc:nth-child(2) { margin-top: 20px; }
.avc:nth-child(4) { margin-top: -20px; }
.avc-emoji { margin-bottom: 10px; color: white; }
.avc-t { font-family: 'Fraunces', serif; font-size: 15px; font-weight: 700; color: white; margin-bottom: 6px; }
.avc-d { font-size: 12px; color: rgba(198,225,189,0.45); line-height: 1.55; }
.cta-wrap {
  background: var(--lime);
  border-radius: var(--rxl);
  margin: 0 60px 80px;
  padding: 72px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.cta-wrap::before {
  content: '';
  position: absolute;
  top: -60px; left: 50%; transform: translateX(-50%);
  width: 500px; height: 300px;
  background: radial-gradient(circle, rgba(255,255,255,0.3), transparent 65%);
  border-radius: 50%;
}
.cta-wrap h2 {
  font-family: 'Fraunces', serif;
  font-size: clamp(28px, 3.5vw, 46px);
  font-weight: 900;
  letter-spacing: -1.5px;
  color: var(--dark);
  margin-bottom: 14px;
  position: relative;
}
.cta-wrap p { font-size: 16px; color: rgba(10,26,15,0.65); max-width: 420px; margin: 0 auto 36px; line-height: 1.7; position: relative; }
.cta-actions { display: flex; gap: 12px; justify-content: center; position: relative; }
.btn-dark {
  background: var(--dark);
  color: white;
}
.btn-dark:hover { background: var(--dark2); transform: translateY(-2px); }
.btn-ghost-dark {
  background: rgba(10,26,15,0.08);
  color: var(--dark);
  border: 2px solid rgba(10,26,15,0.15);
}
.btn-ghost-dark:hover { background: rgba(10,26,15,0.13); transform: translateY(-2px); }
footer {
  background: var(--dark);
  padding: 60px 60px 36px;
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 60px;
  margin-bottom: 48px;
}
.footer-logo {
  font-family: 'Fraunces', serif;
  font-weight: 900;
  font-size: 22px;
  color: white;
  margin-bottom: 12px;
  display: flex; align-items: center; gap: 8px;
}
.footer-logo .fp { background: var(--lime); color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 10px; font-weight: 800; padding: 3px 8px; border-radius: 100px; }
.footer-desc { font-size: 14px; color: rgba(198,225,189,0.4); line-height: 1.7; max-width: 260px; }
.footer-col h5 {
  font-size: 12px; font-weight: 700;
  letter-spacing: 0.08em; text-transform: uppercase;
  color: white; margin-bottom: 18px;
}
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.footer-col ul li a { font-size: 14px; color: rgba(198,225,189,0.4); text-decoration: none; transition: color .2s; }
.footer-col ul li a:hover { color: var(--lime); }
.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid rgba(123,190,112,0.08);
  display: flex; justify-content: space-between; align-items: center;
  font-size: 13px; color: rgba(198,225,189,0.25);
}
.footer-bottom a { color: var(--lime); text-decoration: none; }
@keyframes fadeSlide {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.reveal {
  opacity: 0; transform: translateY(28px);
  transition: opacity .65s ease, transform .65s ease;
}
.reveal.in { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: .1s; }
.reveal-delay-2 { transition-delay: .2s; }
.reveal-delay-3 { transition-delay: .3s; }
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--off); }
::-webkit-scrollbar-thumb { background: var(--lime); border-radius: 3px; }
@media (max-width: 1100px) {
  #home, .features-grid, .footer-grid, .about-strip { grid-template-columns: 1fr; }
  .stats-row { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 720px) {
  nav { padding: 0 18px; gap: 16px; }
  .nav-links { display: none; }
  .hero-left, .section-wrap, footer, .stats-row, .about-strip, .cta-wrap { padding-left: 20px; padding-right: 20px; margin-left: 0; margin-right: 0; }
  .hero-left { padding-top: 36px; padding-bottom: 36px; }
  .stats-row { grid-template-columns: 1fr; }
  .about-strip, .cta-wrap { padding-top: 40px; padding-bottom: 40px; }
}
`;




