import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ClassesPage } from './pages/ClassesPage';
import { ForumPage } from './pages/ForumPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { legacyRoutes, routes } from './lib/routes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.homeAlias} element={<Navigate to={routes.home} replace />} />

        <Route path={routes.products} element={<ProductsPage />} />
        <Route path={routes.forum} element={<ForumPage />} />
        <Route path={routes.classes} element={<ClassesPage />} />

        <Route path={legacyRoutes.home} element={<Navigate to={routes.home} replace />} />
        <Route path="/produk" element={<Navigate to={routes.products} replace />} />
        <Route path={legacyRoutes.products} element={<Navigate to={routes.products} replace />} />
        <Route path="/forum" element={<Navigate to={routes.forum} replace />} />
        <Route path={legacyRoutes.forum} element={<Navigate to={routes.forum} replace />} />
        <Route path="/kelas" element={<Navigate to={routes.classes} replace />} />
        <Route path={legacyRoutes.classes} element={<Navigate to={routes.classes} replace />} />

        <Route path="*" element={<Navigate to={routes.home} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
