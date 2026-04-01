import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../lib/database';

interface ProtectedRouteProps {
  requiredRole?: UserRole; // 'admin', 'student', or undefined (meaning just be logged in)
  redirectPath: string;
}

export function ProtectedRoute({ requiredRole, redirectPath }: ProtectedRouteProps) {
  const { user } = useAuth();

  // 1. Not logged in at all?
  if (!user) {
    return <Navigate to={redirectPath} replace />;
  }

  // 2. Logged in, but wrong role?
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={redirectPath} replace />;
  }

  // 3. Authenticated properly!
  return <Outlet />;
}
