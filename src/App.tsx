import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RoompiPageEmbed } from './components/RoompiPageEmbed';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoompiPageEmbed fileName="index.html" title="Roompi-Hub — Platform Kolaborasi Tenant, Mentor & Kelas" />} />
        <Route path="/index.html" element={<RoompiPageEmbed fileName="index.html" title="Roompi-Hub — Platform Kolaborasi Tenant, Mentor & Kelas" />} />
        <Route path="/produk.html" element={<RoompiPageEmbed fileName="produk.html" title="Produk — Roompi-Hub" />} />
        <Route path="/forum.html" element={<RoompiPageEmbed fileName="forum.html" title="Forum — Roompi-Hub" />} />
        <Route path="/kelas.html" element={<RoompiPageEmbed fileName="kelas.html" title="Kelas — Roompi-Hub" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
