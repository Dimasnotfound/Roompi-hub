import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Coffee, CupSoda, Heart, ImageUp, Monitor, Package2, Search, Shirt, ShoppingBag, Sparkles, Star, Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { routes } from '../lib/routes';
import { useReveal } from '../hooks/useReveal';

type ProductItem = {
  icon: LucideIcon;
  imageClass: string;
  badge?: { className: string; label: string };
  category: string;
  name: string;
  ratingCount: string;
  seller: string;
  sellerAvatar: string;
  sellerStyle: CSSProperties;
  price: string;
  strikePrice?: string;
  delayClass?: string;
};

type CategoryItem = {
  icon: LucideIcon;
  label: string;
};

const products: ProductItem[] = [
  {
    icon: CupSoda,
    imageClass: 'pimg1',
    badge: { className: 'badge-new', label: 'Baru' },
    category: 'Kuliner',
    name: 'Teh Herbal Premium Nusantara',
    ratingCount: '4.9 (128)',
    seller: "Rina's Herbal",
    sellerAvatar: 'RS',
    sellerStyle: { background: '#4AAD5A' },
    price: 'Rp 45.000',
    strikePrice: 'Rp 60.000',
  },
  {
    icon: Shirt,
    imageClass: 'pimg2',
    badge: { className: 'badge-hot', label: 'Hot' },
    category: 'Fashion',
    name: 'Batik Kontemporer Series Loka',
    ratingCount: '4.8 (94)',
    seller: 'Atelier Batik',
    sellerAvatar: 'AB',
    sellerStyle: { background: '#A8D49C', color: '#034B28' },
    price: 'Rp 185.000',
    delayClass: 'reveal-delay-1',
  },
  {
    icon: Monitor,
    imageClass: 'pimg3',
    badge: { className: 'badge-sale', label: 'DISKON' },
    category: 'Digital',
    name: 'Template Bisnis Plan Canva Pro',
    ratingCount: '4.7 (67)',
    seller: 'DigitalWorks',
    sellerAvatar: 'DK',
    sellerStyle: { background: '#5EAA67' },
    price: 'Rp 35.000',
    strikePrice: 'Rp 75.000',
    delayClass: 'reveal-delay-2',
  },
  {
    icon: Sparkles,
    imageClass: 'pimg4',
    badge: { className: 'badge-new', label: 'Baru' },
    category: 'Kecantikan',
    name: 'Serum Vitamin C Alami Local Brand',
    ratingCount: '4.9 (203)',
    seller: 'GlowLocal',
    sellerAvatar: 'YP',
    sellerStyle: { background: '#6EB56B' },
    price: 'Rp 120.000',
    delayClass: 'reveal-delay-3',
  },
  {
    icon: Package2,
    imageClass: 'pimg5',
    category: 'Kerajinan',
    name: 'Anyaman Rotan Custom Minimalis',
    ratingCount: '5.0 (41)',
    seller: 'Rattan Co.',
    sellerAvatar: 'MF',
    sellerStyle: { background: '#1E7F3F' },
    price: 'Rp 320.000',
    delayClass: 'reveal-delay-4',
  },
  {
    icon: Coffee,
    imageClass: 'pimg6',
    badge: { className: 'badge-hot', label: 'Hot' },
    category: 'Kuliner',
    name: 'Kopi Robusta Flores Single Origin',
    ratingCount: '4.9 (156)',
    seller: 'NusaBean',
    sellerAvatar: 'SN',
    sellerStyle: { background: '#4E7F59' },
    price: 'Rp 95.000',
    strikePrice: 'Rp 120.000',
    delayClass: 'reveal-delay-5',
  },
];

const filterChips: CategoryItem[] = [
  { icon: ShoppingBag, label: 'Semua' },
  { icon: CupSoda, label: 'Kuliner' },
  { icon: Shirt, label: 'Fashion' },
  { icon: Monitor, label: 'Digital' },
  { icon: Package2, label: 'Kerajinan' },
  { icon: Sparkles, label: 'Lainnya' },
];
const sidebarCategories: CategoryItem[] = [
  { icon: ShoppingBag, label: 'Semua Produk' },
  { icon: CupSoda, label: 'Kuliner' },
  { icon: Shirt, label: 'Fashion' },
  { icon: Monitor, label: 'Digital' },
  { icon: Package2, label: 'Kerajinan' },
  { icon: Sparkles, label: 'Lainnya' },
];
const sidebarCounts = ['580', '142', '98', '76', '64', '200'];

export function ProductsPage() {
  useDocumentTitle('Produk — Roompi-Hub');
  useReveal();

  const [modalOpen, setModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [favorites, setFavorites] = useState<boolean[]>(() => products.map(() => false));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFavorite = (index: number) => {
    setFavorites((current) => current.map((value, itemIndex) => (itemIndex === index ? !value : value)));
  };

  return (
    <>
      <style>{productsStyles}</style>

      <nav>
        <Link to={routes.home} className="logo">
          Roompi-Hub <span className="logo-pill">Beta</span>
        </Link>
        <ul className="nav-links">
          <li><Link to={routes.home}>Siswa Belajar</Link></li>
          <li><Link to={routes.products} className="active">Produk</Link></li>
          <li><Link to={routes.forum}>Forum</Link></li>
          <li><Link to={routes.classes}>Kelas</Link></li>
          <li><a href="#" className="nav-cta">Bergabung</a></li>
        </ul>
      </nav>

      <div className="page-hero">
        <div className="page-hero-inner">
          <div>
            <div className="page-tag"><ShoppingBag size={14} /> Marketplace</div>
            <h1>
              Produk dari
              <br />
              <em>Tenant Terbaik</em>
            </h1>
            <p>Temukan produk inovatif dari ratusan tenant Roompi-Hub. Dari kuliner, fashion, hingga produk digital.</p>
          </div>
          <button className="upload-btn" type="button" onClick={() => setModalOpen(true)}>
            + Upload Produk Saya
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <span className="filter-label">Kategori:</span>
        {filterChips.map((chip, index) => {
          const Icon = chip.icon;
          return (
          <button
            key={chip.label}
            type="button"
            className={`filter-chip ${activeFilter === index ? 'active' : ''}`}
            onClick={() => setActiveFilter(index)}
          >
            <Icon size={14} /> {chip.label}
          </button>
          );
        })}
        <div className="filter-search">
          <Search size={14} />
          <input type="text" placeholder="Cari produk..." />
        </div>
      </div>

      <div className="produk-layout">
        <div className="sidebar">
          <div className="sidebar-section">
            <h3>Kategori</h3>
            {sidebarCategories.map((category, index) => {
              const Icon = category.icon;
              return (
              <div
                key={category.label}
                className={`cat-item ${activeCategory === index ? 'active' : ''}`}
                onClick={() => setActiveCategory(index)}
              >
                <span><Icon size={14} /> {category.label}</span> <span className="cat-count">{sidebarCounts[index]}</span>
              </div>
              );
            })}
          </div>
          <div className="sidebar-section">
            <h3>Rentang Harga</h3>
            <div className="price-range">
              <input type="range" min="0" max="1000000" defaultValue="500000" />
              <div className="price-labels"><span>Rp 0</span><span>Rp 1jt</span></div>
            </div>
          </div>
          <div className="sidebar-section">
            <h3>Rating</h3>
            <div className="cat-item"><span><Star size={14} /> 5 bintang</span></div>
            <div className="cat-item"><span><Star size={14} /> 4+ bintang</span></div>
            <div className="cat-item"><span><Star size={14} /> 3+ bintang</span></div>
          </div>
        </div>

        <div className="produk-main">
          <div className="produk-top-bar">
            <div className="produk-count">Menampilkan <strong>580 produk</strong></div>
            <select className="sort-select" defaultValue="Terbaru">
              <option>Terbaru</option>
              <option>Terpopuler</option>
              <option>Harga Terendah</option>
              <option>Harga Tertinggi</option>
              <option>Rating Terbaik</option>
            </select>
          </div>

          <div className="produk-grid">
            {products.map((product, index) => {
              const ProductIcon = product.icon;
              return (
              <div key={product.name} className={`produk-card reveal ${product.delayClass ?? ''}`.trim()}>
                <div className={`produk-img ${product.imageClass}`}>
                  <ProductIcon size={60} />
                  {product.badge ? <span className={`produk-badge ${product.badge.className}`}>{product.badge.label}</span> : null}
                  <div
                    className="produk-fav"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleFavorite(index);
                    }}
                  >
                    <Heart size={16} fill={favorites[index] ? 'currentColor' : 'none'} />
                  </div>
                </div>
                <div className="produk-body">
                  <div className="produk-cat">{product.category}</div>
                  <div className="produk-name">{product.name}</div>
                  <div className="produk-rating"><span className="stars"><Star size={13} fill="currentColor" /></span> {product.ratingCount}</div>
                  <div className="produk-seller"><div className="seller-av" style={product.sellerStyle}>{product.sellerAvatar}</div> {product.seller}</div>
                  <div className="produk-footer">
                    <div className="produk-price">{product.price}{product.strikePrice ? <span>{product.strikePrice}</span> : null}</div>
                    <button className="produk-add" type="button">+ Hubungi</button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`modal-overlay ${modalOpen ? 'open' : ''}`} id="uploadModal" onClick={() => setModalOpen(false)}>
        <div className="modal" onClick={(event) => event.stopPropagation()}>
          <h3>Upload Produk</h3>
          <p>Bagikan produkmu kepada seluruh komunitas Roompi-Hub</p>
          <div className="form-group">
            <label>Nama Produk</label>
            <input type="text" placeholder="Contoh: Batik Kontemporer Series..." />
          </div>
          <div className="form-group">
            <label>Kategori</label>
            <select>
              <option>Kuliner</option>
              <option>Fashion</option>
              <option>Digital</option>
              <option>Kerajinan</option>
              <option>Lainnya</option>
            </select>
          </div>
          <div className="form-group">
            <label>Deskripsi</label>
            <textarea placeholder="Ceritakan produk kamu..." />
          </div>
          <div className="form-group">
            <label>Harga (Rp)</label>
            <input type="number" placeholder="85000" />
          </div>
          <div className="form-group">
            <label>Foto Produk</label>
            <div className="img-upload-area"><ImageUp size={28} /> <p>Klik untuk upload foto produk</p><input type="file" accept="image/*" style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' }} /></div>
          </div>
          <div className="modal-actions">
            <button className="modal-cancel" type="button" onClick={() => setModalOpen(false)}>Batal</button>
            <button className="modal-submit" type="button"><Upload size={16} /> Upload Produk</button>
          </div>
        </div>
      </div>

      <footer>
        <div className="footer-bottom">
          <span>© 2025 Roompi-Hub · <Link to={routes.home}>Beranda</Link></span>
          <span>Made with <Heart size={14} style={{ verticalAlign: 'text-bottom' }} /> for UMKM Indonesia</span>
        </div>
      </footer>
    </>
  );
}

const productsStyles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,700&display=swap');
:root {
  --lime: #7BBE70; --lime2: #A8D49C; --lime3: #C6E1BD;
  --green: #4AAD5A; --green2: #1E7F3F; --green3: #055F32;
  --dark: #034B28; --dark2: #02391E; --mid: #136A37;
  --text: #163623; --muted: #58745E; --white: #FFFFFF;
  --off: #EEF3EC; --r: 16px; --rlg: 24px; --rxl: 36px;
}
* { box-sizing: border-box; }
body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--off); color: var(--text); }
nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 999;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 48px; height: 68px;
  background: rgba(238,243,236,0.92); backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(74,173,90,0.1);
  box-shadow: 0 2px 30px rgba(10,26,15,0.06);
}
.logo { font-family: 'Fraunces', serif; font-weight: 900; font-size: 21px; color: var(--dark); text-decoration: none; display: flex; align-items: center; gap: 10px; }
.logo-pill { background: var(--lime); color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; padding: 3px 8px; border-radius: 100px; }
.nav-links { display: flex; align-items: center; gap: 4px; list-style: none; }
.nav-links a { font-size: 14px; font-weight: 600; color: var(--muted); text-decoration: none; padding: 8px 16px; border-radius: 100px; transition: all .2s; }
.nav-links a:hover, .nav-links a.active { color: var(--dark); background: rgba(123,190,112,0.2); }
.nav-links a.active { color: var(--green2); }
.nav-cta { background: var(--lime) !important; color: var(--dark) !important; font-weight: 700 !important; }
.nav-cta:hover { background: var(--lime2) !important; }
.page-hero {
  padding: 140px 60px 60px;
  background: linear-gradient(135deg, var(--dark) 0%, var(--mid) 100%);
  position: relative; overflow: hidden;
}
.page-hero::before {
  content: ''; position: absolute; top: -80px; right: 100px;
  width: 400px; height: 400px; border-radius: 50%;
  background: radial-gradient(circle, rgba(123,190,112,0.15), transparent 70%);
}
.page-hero::after {
  content: ''; position: absolute; bottom: -60px; left: 80px;
  width: 250px; height: 250px; border-radius: 50%;
  background: radial-gradient(circle, rgba(74,173,90,0.1), transparent 70%);
}
.page-hero-inner {
  position: relative; z-index: 1;
  display: flex; align-items: flex-end; justify-content: space-between;
  flex-wrap: wrap; gap: 24px;
}
.page-tag {
  display: inline-flex; align-items: center; gap: 6px;
  background: rgba(123,190,112,0.15); color: var(--lime);
  font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
  padding: 5px 12px; border-radius: 100px; margin-bottom: 16px;
}
.page-hero h1 {
  font-family: 'Fraunces', serif; font-weight: 900;
  font-size: clamp(34px, 4vw, 54px);
  letter-spacing: -2px; line-height: 1.08;
  color: white; margin-bottom: 14px;
}
.page-hero h1 em { color: var(--lime); font-style: italic; }
.page-hero p { font-size: 16px; color: rgba(198,225,189,0.55); max-width: 480px; line-height: 1.7; }
.upload-btn {
  background: var(--lime); color: var(--dark);
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-weight: 700; font-size: 14px;
  padding: 12px 24px; border-radius: 100px;
  border: none; cursor: pointer;
  display: inline-flex; align-items: center; gap: 8px;
  transition: all .3s; white-space: nowrap;
}
.upload-btn:hover { background: var(--lime2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(123,190,112,0.35); }
.filter-bar {
  padding: 28px 60px;
  background: white;
  border-bottom: 1px solid rgba(74,173,90,0.08);
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  position: sticky; top: 68px; z-index: 90;
}
.filter-label { font-size: 13px; font-weight: 600; color: var(--muted); margin-right: 4px; }
.filter-chip {
  padding: 7px 18px;
  border-radius: 100px;
  font-size: 13px; font-weight: 600;
  border: 1.5px solid rgba(74,173,90,0.15);
  color: var(--muted); background: transparent;
  cursor: pointer; transition: all .2s;
  display: inline-flex; align-items: center; gap: 6px;
}
.filter-chip:hover, .filter-chip.active { background: var(--lime); color: var(--dark); border-color: var(--lime); }
.filter-search {
  margin-left: auto;
  display: flex; align-items: center; gap: 8px;
  background: var(--off);
  border: 1.5px solid rgba(74,173,90,0.15);
  border-radius: 100px;
  padding: 8px 18px;
  transition: border-color .2s;
}
.filter-search:focus-within { border-color: var(--green); }
.filter-search input {
  border: none; background: transparent; outline: none;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 14px; color: var(--text); width: 180px;
}
.filter-search input::placeholder { color: var(--muted); }
.produk-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 0;
  padding: 40px 60px;
  align-items: start;
}
.sidebar {
  position: sticky; top: 140px;
  padding-right: 32px;
}
.sidebar h3 { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 700; color: var(--dark); margin-bottom: 16px; }
.sidebar-section { margin-bottom: 32px; }
.cat-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 14px; border-radius: 12px;
  font-size: 14px; font-weight: 500; color: var(--text);
  cursor: pointer; transition: all .2s;
}
.cat-item span { display: inline-flex; align-items: center; gap: 6px; }
.cat-item:hover, .cat-item.active { background: var(--lime3); color: var(--green3); }
.cat-item.active { font-weight: 700; }
.cat-count { font-size: 12px; background: rgba(123,190,112,0.3); color: var(--green3); padding: 2px 8px; border-radius: 100px; font-weight: 600; }
.price-range { display: flex; flex-direction: column; gap: 10px; }
.price-range input[type='range'] { width: 100%; accent-color: var(--green); }
.price-labels { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); }
.produk-top-bar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; }
.produk-count { font-size: 14px; color: var(--muted); }
.produk-count strong { color: var(--dark); }
.sort-select {
  border: 1.5px solid rgba(74,173,90,0.15);
  border-radius: 100px; padding: 7px 16px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 13px; font-weight: 600; color: var(--text);
  background: white; outline: none; cursor: pointer;
}
.produk-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.produk-card {
  background: white;
  border-radius: var(--rlg);
  overflow: hidden;
  border: 1px solid rgba(74,173,90,0.1);
  transition: all .3s;
  cursor: pointer;
}
.produk-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(10,26,15,0.1); border-color: rgba(123,190,112,0.4); }
.produk-img {
  height: 200px; position: relative; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
.pimg1 { background: linear-gradient(135deg, #E3EFDF, #C5FFD4); }
.pimg2 { background: linear-gradient(135deg, #EEF3EC, #D7E8CD); }
.pimg3 { background: linear-gradient(135deg, #E3EFDF, #B8D9B0); }
.pimg4 { background: linear-gradient(135deg, #EEF3EC, #D4E7CA); }
.pimg5 { background: linear-gradient(135deg, #E8F1E4, #C0DAB6); }
.pimg6 { background: linear-gradient(135deg, #EEF4EA, #CDE1C5); }
.produk-badge {
  position: absolute; top: 12px; left: 12px;
  font-size: 11px; font-weight: 700;
  padding: 4px 10px; border-radius: 100px;
  backdrop-filter: blur(4px);
}
.badge-new { background: var(--lime); color: var(--dark); }
.badge-hot { background: #2E8A47; color: white; }
.badge-sale { background: var(--dark); color: var(--lime); }
.produk-fav {
  position: absolute; top: 12px; right: 12px;
  width: 34px; height: 34px; border-radius: 50%;
  background: white; display: flex; align-items: center; justify-content: center;
  font-size: 15px; cursor: pointer; transition: transform .2s;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
}
.produk-fav:hover { transform: scale(1.15); }
.produk-body { padding: 18px 20px 20px; }
.produk-cat { font-size: 11px; font-weight: 700; color: var(--green); letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 6px; }
.produk-name { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 700; color: var(--dark); margin-bottom: 6px; line-height: 1.3; }
.produk-seller { font-size: 12px; color: var(--muted); margin-bottom: 12px; display: flex; align-items: center; gap: 6px; }
.seller-av { width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: white; }
.produk-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 12px; border-top: 1px solid rgba(74,173,90,0.08); }
.produk-price { font-family: 'Fraunces', serif; font-size: 18px; font-weight: 900; color: var(--dark); }
.produk-price span { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 400; color: var(--muted); text-decoration: line-through; display: block; }
.produk-add {
  background: var(--lime); color: var(--dark);
  font-size: 12px; font-weight: 700;
  padding: 8px 16px; border-radius: 100px;
  border: none; cursor: pointer;
  transition: all .25s; display: flex; align-items: center; gap: 4px;
}
.produk-add:hover { background: var(--lime2); transform: scale(1.05); }
.produk-rating { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--muted); margin-bottom: 12px; }
.stars { color: #4AAD5A; letter-spacing: -1px; }
.stars svg, .produk-fav svg, .filter-search svg, .img-upload-area svg, .page-tag svg { flex-shrink: 0; }
.modal-overlay {
  position: fixed; inset: 0; z-index: 1000;
  background: rgba(10,26,15,0.6); backdrop-filter: blur(4px);
  display: none; align-items: center; justify-content: center;
}
.modal-overlay.open { display: flex; }
.modal {
  background: white; border-radius: var(--rxl); padding: 40px;
  width: 90%; max-width: 520px;
  box-shadow: 0 40px 80px rgba(10,26,15,0.25);
  animation: modalIn .35s ease;
}
@keyframes modalIn { from { opacity:0; transform: scale(.95) translateY(20px); } to { opacity:1; transform: scale(1) translateY(0); } }
.modal h3 { font-family: 'Fraunces', serif; font-size: 24px; font-weight: 900; color: var(--dark); margin-bottom: 6px; }
.modal p { font-size: 14px; color: var(--muted); margin-bottom: 28px; }
.form-group { margin-bottom: 18px; }
.form-group label { display: block; font-size: 13px; font-weight: 600; color: var(--dark); margin-bottom: 6px; }
.form-group input, .form-group textarea, .form-group select {
  width: 100%; border: 1.5px solid rgba(74,173,90,0.2); border-radius: 12px;
  padding: 11px 14px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; color: var(--text);
  outline: none; transition: border-color .2s; background: var(--off);
}
.form-group input:focus, .form-group textarea:focus, .form-group select:focus { border-color: var(--green); background: white; }
.form-group textarea { height: 90px; resize: vertical; }
.img-upload-area {
  position: relative;
  border: 2px dashed rgba(74,173,90,0.25); border-radius: 12px;
  padding: 28px; text-align: center; cursor: pointer;
  transition: all .2s; background: var(--off);
}
.img-upload-area:hover { border-color: var(--green); background: rgba(123,190,112,0.04); }
.img-upload-area p { font-size: 13px; color: var(--muted); margin-top: 8px; }
.modal-actions { display: flex; gap: 12px; margin-top: 24px; }
.modal-cancel { background: transparent; border: 1.5px solid rgba(74,173,90,0.2); color: var(--muted); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 14px; padding: 11px 24px; border-radius: 100px; cursor: pointer; flex: 1; transition: all .2s; }
.modal-cancel:hover { border-color: var(--dark); color: var(--dark); }
.modal-submit { background: var(--lime); color: var(--dark); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; padding: 11px 24px; border-radius: 100px; border: none; cursor: pointer; flex: 2; transition: all .2s; }
.modal-submit:hover { background: var(--lime2); }
footer { background: var(--dark); padding: 40px 60px; }
.footer-bottom { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: rgba(198,225,189,0.25); }
.footer-bottom a { color: var(--lime); text-decoration: none; }
.reveal { opacity: 0; transform: translateY(24px); transition: opacity .6s ease, transform .6s ease; }
.reveal.in { opacity: 1; transform: translateY(0); }
.reveal-delay-1 { transition-delay: .1s; }
.reveal-delay-2 { transition-delay: .2s; }
.reveal-delay-3 { transition-delay: .3s; }
.reveal-delay-4 { transition-delay: .4s; }
.reveal-delay-5 { transition-delay: .5s; }
::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: var(--off); } ::-webkit-scrollbar-thumb { background: var(--lime); border-radius: 3px; }
@media (max-width: 1100px) { .produk-layout, .produk-grid { grid-template-columns: 1fr; } .sidebar { position: static; padding-right: 0; margin-bottom: 24px; } }
@media (max-width: 720px) { nav, .page-hero, .filter-bar, .produk-layout, footer { padding-left: 18px; padding-right: 18px; } .nav-links { display: none; } }
`;



