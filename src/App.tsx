import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ContentProvider } from './context/ContentContext';
import { StoreProvider } from './context/StoreContext';
import { ArticlePage } from './pages/ArticlePage';
import { AtelierPage } from './pages/AtelierPage';
import { CollectionPage } from './pages/CollectionPage';
import { CommissionPage } from './pages/CommissionPage';
import { ContactPage } from './pages/ContactPage';
import { DesignStudioPage } from './pages/DesignStudioPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductPage } from './pages/ProductPage';
import { ProjectPage } from './pages/ProjectPage';
import { SpacesPage } from './pages/SpacesPage';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

// The Content Studio is hidden from public visitors; load its code only when /admin is visited.
const AdminPage = lazy(() => import('./pages/AdminPage').then((module) => ({ default: module.AdminPage })));

const adminFallback = (
  <div className="flex min-h-screen items-center justify-center bg-bone text-[0.9rem] text-ink/60" role="status">
    Loading Content Studio…
  </div>
);

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ContentProvider>
        <StoreProvider>
          <Routes>
            <Route
              path="admin"
              element={
                <Suspense fallback={adminFallback}>
                  <AdminPage />
                </Suspense>
              }
            />
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="collection" element={<CollectionPage />} />
              <Route path="collection/:slug" element={<ProductPage />} />
              <Route path="design" element={<DesignStudioPage />} />
              <Route path="spaces" element={<SpacesPage />} />
              <Route path="spaces/:slug" element={<ProjectPage />} />
              <Route path="atelier" element={<AtelierPage />} />
              <Route path="journal" element={<JournalPage />} />
              <Route path="journal/:slug" element={<ArticlePage />} />
              <Route path="commission" element={<CommissionPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </StoreProvider>
      </ContentProvider>
    </BrowserRouter>
  );
}
