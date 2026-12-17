import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Layout } from './components/Layout';
import { useAuth } from './context/AuthContext';
import { DiscoverPage } from './pages/DiscoverPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { SubmitEventPage } from './pages/SubmitEventPage';

function ProtectedSubmit() {
  const { user, ready } = useAuth();
  const location = useLocation();
  if (!ready) return <main className="page-main"><div className="detail-skeleton">Getting your account ready…</div></main>;
  return user ? <SubmitEventPage /> : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}

function AuthRoute({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  if (!ready) return <main className="page-main"><div className="detail-skeleton">Getting your account ready…</div></main>;
  return user ? <Navigate to="/" replace /> : children;
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DiscoverPage />} />
        <Route path="events/:id" element={<EventDetailPage />} />
        <Route path="submit" element={<ProtectedSubmit />} />
        <Route path="login" element={<AuthRoute><LoginPage /></AuthRoute>} />
        <Route path="register" element={<AuthRoute><RegisterPage /></AuthRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
