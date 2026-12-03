import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import { RiskExplorer } from './pages/RiskExplorer';
import { DataSources } from './pages/DataSources';
import { ModuleMonitor } from './pages/ModuleMonitor';
import { Portfolio } from './pages/Portfolio';
import { Intake } from './pages/Intake';
import { DecisionWorkbench } from './pages/DecisionWorkbench';
import { SpotlightNavbar } from './components/shared/SpotlightNavbar';
import { SystemLoader } from './components/SystemLoader';
import { NotificationProvider } from './components/shared/NotificationSystem';
import { GuidedTour } from './components/shared/GuidedTour';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Loader2 } from 'lucide-react';
import { Login } from './pages/Login';
import { TenantConsole } from './pages/TenantConsole';
import { PlatformOverview } from './pages/PlatformOverview';
import { SuperAdminDashboard } from './pages/dashboards/SuperAdminDashboard';
import { TenantAdminDashboard } from './pages/dashboards/TenantAdminDashboard';
import { UnderwriterDashboard } from './pages/dashboards/UnderwriterDashboard';
import { RoleRoute, RoleDashboardRedirect } from './components/dashboard/RoleRoute';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, userProfile, loading } = useAuth();

  if (loading || (user && !userProfile)) {
    return (
      <div className="min-h-screen bg-sage-bg flex flex-col items-center justify-center gap-3 text-forest-text">
        <Loader2 className="animate-spin text-moss-accent" size={48} />
        <p className="text-sm font-bold text-olive-detail">Verifying credentials...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <main className="p-6 md:p-12 max-w-7xl mx-auto w-full">
      {children}
    </main>
  );
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) {
    return <Navigate to="/dashboard/loan-portfolio" replace />;
  }
  return <>{children}</>;
};

const SuperAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userProfile } = useAuth();
  if (userProfile?.role !== 'super_admin') {
    return (
      <div className="card-sage border-orange-800/20 bg-orange-800/5 p-8 text-center max-w-xl mx-auto my-12">
        <p className="text-orange-800 font-bold text-lg">Access Denied</p>
        <p className="text-sm text-olive-detail mt-2">Only platform super administrators can access the tenants console.</p>
      </div>
    );
  }
  return <>{children}</>;
};

// Wrapper components to map useParams into component props
const DashboardWithId = () => {
  const { id } = useParams<{ id: string }>();
  return <Dashboard applicationId={id || ''} />;
};

const RiskExplorerWithId = () => {
  const { id } = useParams<{ id: string }>();
  return <RiskExplorer applicationId={id || ''} />;
};

const DecisionWorkbenchRoute = () => {
  const { userProfile } = useAuth();
  const { id } = useParams<{ id: string }>();
  if (userProfile?.role === 'credit_officer') {
    return (
      <div className="card-sage border-orange-800/20 bg-orange-800/5 p-8 text-center max-w-xl mx-auto my-12">
        <p className="text-orange-800 font-bold text-lg">Access Restrained</p>
        <p className="text-sm text-olive-detail mt-2">Your system role (Credit Officer) is restricted from saving decisions inside the Decision Workbench. Contact an Underwriter or Administrator for authorization.</p>
      </div>
    );
  }
  return <DecisionWorkbench applicationId={id || ''} />;
};

const ModuleMonitorWithId = () => {
  const { id } = useParams<{ id: string }>();
  return <ModuleMonitor applicationId={id || ''} />;
};

const AppRoutes = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = React.useState(false);

  if (!isLoaded) {
    return <SystemLoader onComplete={() => setIsLoaded(true)} />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage onStart={() => navigate('/dashboard/loan-portfolio')} />} />
      <Route path="/landing" element={<LandingPage onStart={() => navigate('/dashboard/loan-portfolio')} />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/platform-overview" element={<PlatformOverview />} />
      <Route path="/company-data" element={<PlatformOverview />} />
      <Route path="/policies" element={<PlatformOverview />} />

      {/* Smart role-based dashboard redirect on login */}
      <Route path="/dashboard" element={<ProtectedRoute><RoleDashboardRedirect /></ProtectedRoute>} />

      {/* Role-specific Home Dashboards */}
      <Route path="/dashboard/super-admin" element={
        <ProtectedRoute>
          <RoleRoute allowedRoles={['super_admin']}>
            <SuperAdminDashboard />
          </RoleRoute>
        </ProtectedRoute>
      } />

      <Route path="/dashboard/tenant-admin" element={
        <ProtectedRoute>
          <RoleRoute allowedRoles={['tenant_admin']}>
            <TenantAdminDashboard />
          </RoleRoute>
        </ProtectedRoute>
      } />

      <Route path="/dashboard/underwriter" element={
        <ProtectedRoute>
          <RoleRoute allowedRoles={['underwriter']}>
            <UnderwriterDashboard />
          </RoleRoute>
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard/loan-portfolio" element={
        <ProtectedRoute>
          <Portfolio 
            onSelectApplication={(id) => navigate(`/dashboard/credit-analysis/${id}`)}
            onNewApplication={() => navigate('/dashboard/new-application')}
          />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/new-application" element={
        <ProtectedRoute>
          <Intake onComplete={(id) => navigate(`/dashboard/credit-analysis/${id}`)} />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/credit-analysis/:id" element={
        <ProtectedRoute>
          <DashboardWithId />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/risk-explorer/:id" element={
        <ProtectedRoute>
          <RiskExplorerWithId />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/decision-workbench/:id" element={
        <ProtectedRoute>
          <DecisionWorkbenchRoute />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/intelligence-sources" element={
        <ProtectedRoute>
          <DataSources />
        </ProtectedRoute>
      } />

      <Route path="/dashboard/ai-model-monitor/:id" element={
        <ProtectedRoute>
          <ModuleMonitorWithId />
        </ProtectedRoute>
      } />

      {/* Super Admin Routes */}
      <Route path="/dashboard/tenants-manager" element={
        <ProtectedRoute>
          <SuperAdminRoute>
            <TenantConsole />
          </SuperAdminRoute>
        </ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <BrowserRouter>
          <SpotlightNavbar />
          <AppRoutes />
          <GuidedTour />
        </BrowserRouter>
      </AuthProvider>
    </NotificationProvider>
  );
}
