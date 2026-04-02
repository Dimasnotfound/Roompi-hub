import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDown,
  ArrowUp,
  Banknote,
  BriefcaseBusiness,
  Eye,
  Flame,
  FolderOpen,
  Heart,
  Lightbulb,
  Megaphone,
  MessageCircle,
  MessageSquareMore,
  MessageSquarePlus,
  MessagesSquare,
  PackageSearch,
  Pin,
  Send,
  TrendingUp,
  Users,
  Clock3,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { routes } from '../lib/routes';
import { useReveal } from '../hooks/useReveal';

type Topic = {
  categoryClass: string;
  categoryLabel: string;
  categoryIcon: LucideIcon;
  pinned?: boolean;
  title: string;
  excerpt: string;
  replies: string;
  views: string;
  time: string;
  authorInitials: string;
  authorStyle: CSSProperties;
  authorName: string;
  authorRole: string;
  votes: number;
};

type TabItem = {
  icon: LucideIcon;
  label: string;
};

type CategoryItem = {
  icon: LucideIcon;
  label: string;
  count: string;
};

const topics: Topic[] = [
  {
    categoryClass: 'cat-ide', categoryLabel: 'Ide Bisnis', categoryIcon: Lightbulb, pinned: true,
    title: 'Panduan Lengkap Memulai UMKM dari Nol - Baca Dulu Sebelum Posting!',
    excerpt: 'Selamat datang di forum Roompi-Hub. Thread ini berisi panduan komprehensif untuk memulai perjalanan kewirausahaan kamu. Mulai dari validasi ide, riset pasar, hingga cara mendapatkan modal pertama.',
    replies: '187 Balasan', views: '12.4k Views', time: 'Admin - 3 hari lalu',
    authorInitials: 'RH', authorStyle: { background: 'var(--lime)', color: 'var(--dark)' }, authorName: 'Roompi Admin', authorRole: 'Moderator', votes: 94,
  },
  {
    categoryClass: 'cat-fin', categoryLabel: 'Pendanaan', categoryIcon: Banknote,
    title: 'Cara Scale Up Bisnis Kuliner ke Skala Nasional Tanpa Modal Besar',
    excerpt: 'Setelah 2 tahun menjalankan usaha katering rumahan, saya berhasil expand ke 5 kota. Ini strategi yang saya pakai dan pelajaran yang saya dapat selama proses scaling.',
    replies: '34 Balasan', views: '3.2k Views', time: '2 jam lalu',
    authorInitials: 'RS', authorStyle: { background: '#4AAD5A' }, authorName: 'Rina Setiawati', authorRole: 'Tenant - Gold', votes: 67,
  },
  {
    categoryClass: 'cat-mkt', categoryLabel: 'Marketing', categoryIcon: Megaphone,
    title: 'Strategi TikTok untuk Bisnis Fashion Lokal - Dari 0 ke 100K Followers',
    excerpt: 'Banyak yang tanya bagaimana saya bisa grow akun TikTok bisnis dari nol sampai 100K followers dalam 4 bulan. Di sini saya share langkah dan pola kontennya.',
    replies: '52 Balasan', views: '8.7k Views', time: '5 jam lalu',
    authorInitials: 'AB', authorStyle: { background: '#5EAA67' }, authorName: 'Andi Baskoro', authorRole: 'Mentor Terverifikasi', votes: 52,
  },
  {
    categoryClass: 'cat-kol', categoryLabel: 'Kolaborasi', categoryIcon: Users,
    title: 'Mencari Co-Founder untuk AgriTech Startup - Butuh Background Teknologi',
    excerpt: 'Saya memiliki konsep bisnis di bidang pertanian presisi yang sudah tervalidasi oleh 20+ petani. Sekarang butuh co-founder dengan kemampuan software development.',
    replies: '18 Balasan', views: '1.9k Views', time: '8 jam lalu',
    authorInitials: 'MF', authorStyle: { background: '#1E7F3F' }, authorName: 'Maya Fitriani', authorRole: 'Tenant', votes: 38,
  },
  {
    categoryClass: 'cat-wir', categoryLabel: 'Kewirausahaan', categoryIcon: BriefcaseBusiness,
    title: 'Gagal Bisnis 3 Kali, Ini yang Saya Pelajari dan Akhirnya Berhasil',
    excerpt: 'Mungkin banyak yang takut untuk cerita pengalaman gagalnya. Tapi menurut saya ini penting untuk dibagikan supaya teman-teman bisa belajar dari kesalahan saya.',
    replies: '73 Balasan', views: '14.2k Views', time: '1 hari lalu',
    authorInitials: 'YP', authorStyle: { background: '#6EB56B' }, authorName: 'Yusuf Pratama', authorRole: 'Tenant - Verified', votes: 29,
  },
  {
    categoryClass: 'cat-fin', categoryLabel: 'Pendanaan', categoryIcon: Banknote,
    title: 'Review Jujur KUR BRI vs KUR BNI - Pengalaman Pribadi Apply Keduanya',
    excerpt: 'Sudah apply keduanya dan akhirnya approved. Saya mau share proses, syarat, dan pengalaman nyata saya termasuk tips yang bikin aplikasi saya langsung lolos.',
    replies: '27 Balasan', views: '5.1k Views', time: '2 hari lalu',
    authorInitials: 'SN', authorStyle: { background: '#4E7F59' }, authorName: 'Sinta Novita', authorRole: 'Tenant', votes: 21,
  },
];

const tabs: TabItem[] = [
  { icon: TrendingUp, label: 'Terpopuler' },
  { icon: Clock3, label: 'Terbaru' },
  { icon: MessageCircle, label: 'Belum Terjawab' },
  { icon: Pin, label: 'Disematkan' },
];

const categories: CategoryItem[] = [
  { icon: Lightbulb, label: 'Ide Bisnis', count: '128' },
  { icon: Megaphone, label: 'Marketing', count: '94' },
  { icon: Banknote, label: 'Pendanaan', count: '67' },
  { icon: Users, label: 'Kolaborasi', count: '53' },
  { icon: BriefcaseBusiness, label: 'Kewirausahaan', count: '41' },
  { icon: PackageSearch, label: 'Produk & Inovasi', count: '38' },
];

const activeMembers = [
  { initials: 'RS', color: '#4AAD5A' },
  { initials: 'AB', color: '#5EAA67' },
  { initials: 'DK', color: '#A8D49C' },
  { initials: 'YP', color: '#6EB56B' },
  { initials: 'MF', color: '#1E7F3F' },
  { initials: 'WA', color: '#055F32' },
  { initials: 'SN', color: '#4E7F59' },
  { initials: 'LR', color: '#7BBE70' },
  { initials: 'BK', color: '#2F9652' },
  { initials: 'FP', color: '#4E9B59' },
] as const;

export function ForumPage() {
  useDocumentTitle('Forum - Roompi-Hub');
  useReveal();

  const [activeTab, setActiveTab] = useState(0);
  const [votes, setVotes] = useState<number[]>(() => topics.map((topic) => topic.votes));
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const newTopicInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const updateVote = (index: number, delta: number) => {
    setVotes((current) => current.map((value, itemIndex) => (itemIndex === index ? Math.max(0, value + delta) : value)));
  };

  return (
    <>
      <style>{forumStyles}</style>

      <nav>
        <Link to={routes.home} className="logo">Roompi-Hub <span className="logo-pill">Beta</span></Link>
        <ul className="nav-links">
          <li><Link to={routes.home}>Siswa Belajar</Link></li>
          <li><Link to={routes.products}>Produk</Link></li>
          <li><Link to={routes.forum} className="active">Forum</Link></li>
          <li><Link to={routes.classes}>Kelas</Link></li>
          <li><a href="#" className="nav-cta">Bergabung</a></li>
        </ul>
      </nav>

      <div className="page-hero">
        <div className="page-hero-inner">
          <div>
            <div className="page-tag"><MessagesSquare size={14} /> Komunitas</div>
            <h1>Forum <em>Diskusi</em><br />Member Roompi-Hub</h1>
            <p>Ruang terbuka untuk berbagi pengalaman, bertanya, dan berdiskusi tentang kewirausahaan bersama sesama member.</p>
          </div>
          <button className="new-topic-btn" type="button" onClick={() => newTopicInputRef.current?.focus()}><MessageSquarePlus size={16} /> Buat Topik Baru</button>
        </div>
      </div>

      <div className="forum-stats">
        <div className="fstat"><span className="fstat-icon"><MessagesSquare size={22} /></span><div><div className="fstat-val">2,410</div><div className="fstat-lbl">Total Topik</div></div></div>
        <div className="fstat"><span className="fstat-icon"><MessageSquareMore size={22} /></span><div><div className="fstat-val">18.6K</div><div className="fstat-lbl">Total Balasan</div></div></div>
        <div className="fstat"><span className="fstat-icon"><Users size={22} /></span><div><div className="fstat-val">340+</div><div className="fstat-lbl">Member Aktif</div></div></div>
        <div className="fstat"><span className="fstat-icon"><Flame size={22} /></span><div><div className="fstat-val">42</div><div className="fstat-lbl">Topik Aktif Hari Ini</div></div></div>
      </div>

      <div className="forum-layout">
        <div className="forum-main">
          <div className="tab-row">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button key={tab.label} type="button" className={`tab ${activeTab === index ? 'active' : ''}`} onClick={() => setActiveTab(index)}><Icon size={14} /> {tab.label}</button>
              );
            })}
          </div>

          {topics.map((topic, index) => {
            const CategoryIcon = topic.categoryIcon;
            return (
              <div key={topic.title} className={`topic-item reveal ${topic.pinned ? 'pinned' : ''}`.trim()}>
                <div className="topic-vote">
                  <button type="button" className="vote-btn" onClick={(event) => { event.stopPropagation(); updateVote(index, 1); }}><ArrowUp size={14} /></button>
                  <div className="vote-count">{votes[index]}</div>
                  <button type="button" className="vote-btn" onClick={(event) => { event.stopPropagation(); updateVote(index, -1); }}><ArrowDown size={14} /></button>
                </div>
                <div className="topic-body">
                  <div className="topic-meta-top">
                    <span className={`topic-cat-badge ${topic.categoryClass}`}><CategoryIcon size={12} /> {topic.categoryLabel}</span>
                    {topic.pinned ? <span className="pin-badge"><Pin size={12} /> Disematkan</span> : null}
                  </div>
                  <div className="topic-title">{topic.title}</div>
                  <div className="topic-excerpt">{topic.excerpt}</div>
                  <div className="topic-info"><span><MessageCircle size={12} /> {topic.replies}</span><span><Eye size={12} /> {topic.views}</span><span><Clock3 size={12} /> {topic.time}</span></div>
                </div>
                <div className="topic-author"><div className="author-av" style={topic.authorStyle}>{topic.authorInitials}</div><div><div className="author-name">{topic.authorName}</div><div className="author-time">{topic.authorRole}</div></div></div>
              </div>
            );
          })}

          <div className="load-more"><button className="load-btn" type="button">Muat Lebih Banyak Topik</button></div>
        </div>

        <div className="forum-sidebar">
          <div className="sidebar-card sc-dark">
            <h4><MessageSquarePlus size={16} /> Buat Topik Baru</h4>
            <div className="new-topic-form">
              <input ref={newTopicInputRef} type="text" className="form-input" id="newTopicInput" placeholder="Judul topik kamu..." />
              <textarea className="form-input ta" placeholder="Isi diskusi..." />
              <select className="form-input"><option value="">Pilih Kategori</option><option>Ide Bisnis</option><option>Marketing</option><option>Pendanaan</option><option>Kolaborasi</option><option>Kewirausahaan</option></select>
              <button className="post-btn" type="button"><Send size={14} /> Post Topik</button>
            </div>
          </div>

          <div className="sidebar-card">
            <h4><FolderOpen size={16} /> Kategori</h4>
            <div className="cat-list">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div key={category.label} className="cat-row" style={activeCategory === index ? { background: 'var(--lime3)' } : undefined} onClick={() => setActiveCategory(index)}><span><Icon size={14} /> {category.label}</span> <span className="cat-cnt">{category.count}</span></div>
                );
              })}
            </div>
          </div>

          <div className="sidebar-card">
            <h4><Users size={16} /> Member Aktif</h4>
            <div className="active-members">
              {activeMembers.map((member) => (
                <div
                  key={member.initials}
                  className="am-av"
                  style={{
                    background: member.color,
                    color: member.color === '#A8D49C' || member.color === '#7BBE70' ? '#034B28' : 'white',
                  }}
                >
                  {member.initials}
                </div>
              ))}
            </div>
            <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '14px' }}>340+ member online hari ini</p>
          </div>

          <div className="sidebar-card sc-dark">
            <h4><TrendingUp size={16} /> Trending Minggu Ini</h4>
            <div className="trending-list">
              <div className="trend-item"><span className="trend-num">01</span><div className="trend-text"><strong>Scale Up Kuliner</strong>67 upvotes - 34 balasan</div></div>
              <div className="trend-item"><span className="trend-num">02</span><div className="trend-text"><strong>TikTok Business</strong>52 upvotes - 52 balasan</div></div>
              <div className="trend-item"><span className="trend-num">03</span><div className="trend-text"><strong>Gagal Bisnis 3x</strong>29 upvotes - 73 balasan</div></div>
              <div className="trend-item"><span className="trend-num">04</span><div className="trend-text"><strong>KUR BRI vs BNI</strong>21 upvotes - 27 balasan</div></div>
            </div>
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

const forumStyles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,700&display=swap');
:root {
  --lime:#7BBE70; --lime2:#A8D49C; --lime3:#C6E1BD;
  --green:#4AAD5A; --green2:#1E7F3F; --green3:#055F32;
  --dark:#034B28; --dark2:#02391E; --mid:#136A37;
  --text:#163623; --muted:#58745E; --white:#FFFFFF;
  --off:#EEF3EC; --r:16px; --rlg:24px; --rxl:36px;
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
  padding: 120px 60px 56px;
  background: var(--dark);
  position: relative; overflow: hidden;
}
.page-hero::before { content: ''; position: absolute; top: -100px; right: -60px; width: 500px; height: 500px; border-radius: 50%; background: radial-gradient(circle, rgba(123,190,112,0.1), transparent 65%); }
.page-hero::after { content: ''; position: absolute; inset: 0; background-image: radial-gradient(rgba(123,190,112,0.12) 1px, transparent 1px); background-size: 40px 40px; }
.page-hero-inner { position: relative; z-index: 1; display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 24px; }
.page-tag { display: inline-flex; align-items: center; gap: 6px; background: rgba(123,190,112,0.12); color: var(--lime); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 5px 12px; border-radius: 100px; margin-bottom: 16px; }
.page-hero h1 { font-family: 'Fraunces', serif; font-weight: 900; font-size: clamp(32px, 4vw, 52px); letter-spacing: -2px; line-height: 1.08; color: white; margin-bottom: 14px; }
.page-hero h1 em { color: var(--lime); font-style: italic; }
.page-hero p { font-size: 15px; color: rgba(198,225,189,0.5); max-width: 460px; line-height: 1.7; }
.new-topic-btn { background: var(--lime); color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; padding: 12px 24px; border-radius: 100px; border: none; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: all .3s; white-space: nowrap; }
.new-topic-btn:hover { background: var(--lime2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(123,190,112,0.35); }
.forum-stats { background: var(--lime); display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; }
.fstat { padding: 20px 28px; border-right: 1px solid rgba(10,26,15,0.08); display: flex; align-items: center; gap: 14px; }
.fstat:last-child { border-right: none; }
.fstat-icon { display: inline-flex; align-items: center; justify-content: center; }
.fstat-val { font-family: 'Fraunces', serif; font-size: 24px; font-weight: 900; color: var(--dark); }
.fstat-lbl { font-size: 12px; font-weight: 600; color: rgba(10,26,15,0.55); }
.forum-layout { display: grid; grid-template-columns: 1fr 300px; gap: 32px; padding: 40px 60px; align-items: start; }
.tab-row { display: flex; gap: 6px; margin-bottom: 24px; flex-wrap: wrap; }
.tab { padding: 9px 20px; border-radius: 100px; font-size: 13px; font-weight: 700; border: 1.5px solid rgba(74,173,90,0.15); color: var(--muted); background: transparent; cursor: pointer; transition: all .2s; display: inline-flex; align-items: center; gap: 6px; }
.tab:hover, .tab.active { background: var(--lime); color: var(--dark); border-color: var(--lime); }
.topic-item { background: white; border: 1px solid rgba(74,173,90,0.1); border-radius: var(--rlg); padding: 22px 26px; margin-bottom: 14px; display: grid; grid-template-columns: auto 1fr auto; gap: 18px; align-items: center; transition: all .3s; cursor: pointer; position: relative; overflow: hidden; }
.topic-item::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: transparent; border-radius: 4px 0 0 4px; transition: background .2s; }
.topic-item:hover { transform: translateX(4px); box-shadow: 0 8px 32px rgba(10,26,15,0.08); border-color: rgba(123,190,112,0.3); }
.topic-item:hover::before, .topic-item.pinned::before { background: var(--lime); }
.topic-vote { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 44px; }
.vote-btn { width: 32px; height: 32px; border-radius: 10px; border: 1.5px solid rgba(74,173,90,0.15); background: transparent; cursor: pointer; transition: all .2s; display: flex; align-items: center; justify-content: center; }
.vote-btn:hover { background: var(--lime3); border-color: var(--lime); }
.vote-count { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 700; color: var(--dark); }
.topic-body { min-width: 0; }
.topic-meta-top { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }
.topic-cat-badge { font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 100px; display: inline-flex; align-items: center; gap: 4px; }
.cat-ide { background: rgba(123,190,112,0.2); color: var(--green3); }
.cat-mkt { background: rgba(94,170,103,0.1); color: #5EAA67; }
.cat-fin { background: rgba(168,212,156,0.18); color: #2D7B42; }
.cat-kol { background: rgba(74,173,90,0.12); color: var(--green2); }
.cat-wir { background: rgba(30,127,63,0.1); color: #1E7F3F; }
.pin-badge { font-size: 11px; font-weight: 700; color: var(--muted); display: flex; align-items: center; gap: 3px; }
.topic-title { font-family: 'Fraunces', serif; font-size: 17px; font-weight: 700; color: var(--dark); margin-bottom: 8px; line-height: 1.3; }
.topic-excerpt { font-size: 13px; color: var(--muted); line-height: 1.55; margin-bottom: 12px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.topic-info { display: flex; align-items: center; gap: 16px; font-size: 12px; color: var(--muted); }
.topic-info span { display: flex; align-items: center; gap: 4px; }
.topic-author { display: flex; align-items: center; gap: 10px; }
.author-av { width: 38px; height: 38px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: white; flex-shrink: 0; }
.author-name { font-size: 13px; font-weight: 600; color: var(--dark); white-space: nowrap; }
.author-time { font-size: 11px; color: var(--muted); }
.forum-sidebar { position: sticky; top: 100px; display: flex; flex-direction: column; gap: 20px; }
.sidebar-card { background: white; border: 1px solid rgba(74,173,90,0.1); border-radius: var(--rlg); padding: 24px; }
.sidebar-card h4 { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 700; color: var(--dark); margin-bottom: 16px; display: inline-flex; align-items: center; gap: 8px; }
.sc-dark { background: var(--dark); }
.sc-dark h4 { color: white; }
.cat-list { display: flex; flex-direction: column; gap: 8px; }
.cat-row { display: flex; align-items: center; justify-content: space-between; padding: 9px 12px; border-radius: 10px; font-size: 13px; font-weight: 500; color: var(--text); cursor: pointer; transition: all .2s; }
.cat-row span { display: inline-flex; align-items: center; gap: 6px; }
.cat-row:hover { background: var(--lime3); }
.cat-cnt { font-size: 11px; background: rgba(123,190,112,0.25); color: var(--green3); padding: 2px 8px; border-radius: 100px; font-weight: 700; }
.active-members { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.am-av { aspect-ratio: 1; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: white; cursor: pointer; transition: transform .2s; }
.am-av:hover { transform: scale(1.1); }
.trending-list { display: flex; flex-direction: column; gap: 10px; }
.trend-item { display: flex; align-items: center; gap: 10px; font-size: 13px; color: rgba(198,225,189,0.6); padding: 8px 0; border-bottom: 1px solid rgba(123,190,112,0.06); }
.trend-item:last-child { border: none; }
.trend-num { font-family: 'Fraunces', serif; font-size: 18px; font-weight: 900; color: rgba(123,190,112,0.2); min-width: 24px; }
.trend-text { flex: 1; line-height: 1.4; }
.trend-text strong { color: rgba(198,225,189,0.8); font-weight: 600; display: block; }
.new-topic-form { display: flex; flex-direction: column; gap: 12px; }
.form-input { width: 100%; border: 1.5px solid rgba(123,190,112,0.15); border-radius: 10px; padding: 10px 14px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; color: rgba(198,225,189,0.8); background: rgba(255,255,255,0.05); outline: none; transition: border-color .2s; }
.form-input::placeholder { color: rgba(198,225,189,0.3); }
.form-input:focus { border-color: var(--lime); }
.form-input.ta { height: 80px; resize: none; }
.post-btn { background: var(--lime); color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 13px; padding: 10px 20px; border-radius: 100px; border: none; cursor: pointer; width: 100%; transition: all .2s; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
.post-btn:hover { background: var(--lime2); }
.load-more { text-align: center; padding: 20px 0 40px; }
.load-btn { background: white; color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; padding: 13px 32px; border-radius: 100px; border: 1.5px solid rgba(74,173,90,0.2); cursor: pointer; transition: all .3s; }
.load-btn:hover { border-color: var(--lime); background: var(--lime3); }
footer { background: var(--dark); padding: 40px 60px; }
.footer-bottom { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: rgba(198,225,189,0.25); }
.footer-bottom a { color: var(--lime); text-decoration: none; }
.reveal { opacity: 0; transform: translateY(20px); transition: opacity .55s ease, transform .55s ease; }
.reveal.in { opacity: 1; transform: translateY(0); }
::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: var(--off); } ::-webkit-scrollbar-thumb { background: var(--lime); border-radius: 3px; }
@media (max-width: 1100px) { .forum-layout { grid-template-columns: 1fr; } }
@media (max-width: 720px) { nav, .page-hero, .forum-layout, footer { padding-left: 18px; padding-right: 18px; } .nav-links { display: none; } .forum-stats { grid-template-columns: repeat(2, 1fr); } }
`;


