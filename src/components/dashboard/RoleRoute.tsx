import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

type Role = 'super_admin' | 'tenant_admin' | 'underwriter' | 'credit_officer';

interface RoleRouteProps {
  children: React.ReactNode;
  /** Roles that are ALLOWED to access this route */
  allowedRoles: Role[];
  /** Where to redirect unauthorized users (defaults to their role home) */
  redirectTo?: string;
}

/** Map each role to its default home path */
export const roleDashboardPath: Record<Role, string> = {
  super_admin: '/dashboard/super-admin',
  tenant_admin: '/dashboard/tenant-admin',
  underwriter: '/dashboard/underwriter',
  credit_officer: '/dashboard/loan-portfolio',
};

export const RoleRoute: React.FC<RoleRouteProps> = ({ children, allowedRoles, redirectTo }) => {
  const { user, userProfile, loading } = useAuth();

  if (loading || (user && !userProfile)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="animate-spin text-moss-accent" size={36} />
        <p className="text-xs font-bold text-olive-detail">Verifying role access...</p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  const role = userProfile?.role as Role;
  if (!allowedRoles.includes(role)) {
    const fallback = redirectTo || roleDashboardPath[role] || '/dashboard/loan-portfolio';
    return <Navigate to={fallback} replace />;
  }

  return <>{children}</>;
};

/** Redirects user to their role-specific dashboard home on first login */
export const RoleDashboardRedirect: React.FC = () => {
  const { user, userProfile, loading } = useAuth();

  if (loading || (user && !userProfile)) {
    return (
      <div className="min-h-screen bg-sage-bg flex flex-col items-center justify-center gap-3">
        <Loader2 className="animate-spin text-moss-accent" size={48} />
        <p className="text-sm font-bold text-olive-detail">Loading your workspace...</p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  const role = userProfile?.role as Role;
  const path = roleDashboardPath[role] || '/dashboard/loan-portfolio';
  return <Navigate to={path} replace />;
};
