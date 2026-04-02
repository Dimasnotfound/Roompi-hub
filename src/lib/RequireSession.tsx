import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { hasDemoSession } from './demo-session';

export function RequireSession() {
  const location = useLocation();

  if (!hasDemoSession()) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

