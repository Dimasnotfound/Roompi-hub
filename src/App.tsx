import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ClassesPage } from './pages/ClassesPage';
import { ForumPage } from './pages/ForumPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />
        <Route path="/produk" element={<Navigate to="/produk.html" replace />} />
        <Route path="/produk.html" element={<ProductsPage />} />
        <Route path="/forum" element={<Navigate to="/forum.html" replace />} />
        <Route path="/forum.html" element={<ForumPage />} />
        <Route path="/kelas" element={<Navigate to="/kelas.html" replace />} />
        <Route path="/kelas.html" element={<ClassesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
