export const routes = {
  home: '/',
  homeAlias: '/beranda',
  products: '/produk-umkm',
  forum: '/forum-komunitas',
  classes: '/kelas-online',
} as const;

export const legacyRoutes = {
  home: '/index.html',
  products: '/produk.html',
  forum: '/forum.html',
  classes: '/kelas.html',
} as const;
