import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  Building2, Users, Activity, ShieldCheck, AlertTriangle,
  CheckCircle2, TrendingUp, Globe, Zap, Crown, ArrowRight,
  BarChart3, Clock, Server
} from 'lucide-react';
import { TenantBadge } from '../../components/dashboard/TenantBadge';
import { useAuth } from '../../contexts/AuthContext';

interface TenantSummary {
  _id: string;
  tenantId: string;
  tenantName: string;
  plan: string;
  status: 'active' | 'suspended' | 'pending';
  userCount: number;
  applicationCount: number;
  createdAt: string;
}

const statusColor: Record<string, string> = {
  active: 'bg-moss-accent/15 text-moss-accent border-moss-accent/20',
  suspended: 'bg-orange-800/10 text-orange-800 border-orange-800/20',
  pending: 'bg-sky-700/10 text-sky-700 border-sky-700/20',
};

export const SuperAdminDashboard: React.FC = () => {
  const { user, userProfile } = useAuth();
  const navigate = useNavigate();
  const [tenants, setTenants] = useState<TenantSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTenants = async () => {
      try {
        const res = await fetch('/api/tenants');
        const json = await res.json();
        if (json.success) setTenants(json.data || []);
      } catch {
        // silently handle
      } finally {
        setLoading(false);
      }
    };
    fetchTenants();
  }, []);

  const systemStats = [
    { label: 'Active Tenants', value: tenants.filter(t => t.status === 'active').length, icon: Building2, color: 'text-moss-accent' },
    { label: 'Total Users', value: tenants.reduce((s, t) => s + (t.userCount || 0), 0), icon: Users, color: 'text-sky-700' },
    { label: 'Total Applications', value: tenants.reduce((s, t) => s + (t.applicationCount || 0), 0), icon: BarChart3, color: 'text-amber-700' },
    { label: 'Platform Uptime', value: '99.99%', icon: Server, color: 'text-forest-text' },
  ];

  return (
    <div className="min-h-screen bg-sage-bg text-forest-text space-y-10 pb-32">

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 pt-8"
      >
        <TenantBadge
          role="super_admin"
          displayName={user?.displayName || user?.email || 'Super Admin'}
        />
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
            Platform Command Centre
          </h1>
          <p className="text-olive-detail mt-1 text-sm">
            Global view across all tenant partitions · Iriskredx Risk Engine
          </p>
        </div>
      </motion.div>

      {/* ── System Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {systemStats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white/80 border border-forest-text/10 rounded-2xl p-6 flex flex-col gap-3"
          >
            <div className={`w-10 h-10 rounded-xl bg-forest-text/5 flex items-center justify-center ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-forest-text">{stat.value}</div>
              <div className="text-xs text-olive-detail font-semibold mt-0.5">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Quick Actions ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Manage Tenants', desc: 'Provision, suspend, or configure tenant partitions', icon: Building2, path: '/dashboard/tenants-manager', accent: 'hover:border-moss-accent/50' },
          { label: 'Intelligence Sources', desc: 'Manage data connectors and API integrations', icon: Globe, path: '/dashboard/intelligence-sources', accent: 'hover:border-sky-700/40' },
          { label: 'System Health', desc: 'Monitor API latency, error rates, and uptime', icon: Activity, path: '/dashboard/tenants-manager', accent: 'hover:border-amber-700/40' },
        ].map((action, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.08 }}
            onClick={() => navigate(action.path)}
            className={`bg-white/80 border border-forest-text/10 ${action.accent} rounded-2xl p-6 text-left flex flex-col gap-3 group hover:shadow-lg transition-all`}
          >
            <action.icon size={20} className="text-forest-text group-hover:text-moss-accent transition-colors" />
            <div>
              <div className="font-bold text-sm text-forest-text">{action.label}</div>
              <div className="text-xs text-olive-detail mt-1 leading-relaxed">{action.desc}</div>
            </div>
            <ArrowRight size={14} className="text-moss-accent opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        ))}
      </div>

      {/* ── Tenant Fleet ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight">Tenant Fleet</h2>
          <button
            onClick={() => navigate('/dashboard/tenants-manager')}
            className="text-xs font-bold text-moss-accent flex items-center gap-1 hover:underline"
          >
            Manage All <ArrowRight size={13} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white/80 border border-forest-text/10 rounded-2xl p-6 h-36 animate-pulse" />
            ))}
          </div>
        ) : tenants.length === 0 ? (
          <div className="bg-white/60 border border-forest-text/10 rounded-2xl p-10 text-center">
            <Building2 size={32} className="text-olive-detail mx-auto mb-3" />
            <p className="text-sm font-bold text-olive-detail">No tenants registered yet.</p>
            <button
              onClick={() => navigate('/dashboard/tenants-manager')}
              className="mt-4 bg-forest-text text-sage-bg px-5 py-2 rounded-xl text-xs font-bold hover:bg-forest-text/90 transition-all"
            >
              Register First Tenant
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tenants.map((tenant, i) => (
              <motion.div
                key={tenant.tenantId || i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="bg-white/80 border border-forest-text/10 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg hover:border-moss-accent/30 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-extrabold text-sm text-forest-text leading-tight">{tenant.tenantName || 'Unnamed Tenant'}</p>
                    <p className="text-[10px] font-mono text-olive-detail mt-0.5">ID: {tenant.tenantId}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${statusColor[tenant.status] || statusColor.pending}`}>
                    {tenant.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-forest-text/5 pt-4">
                  <div>
                    <div className="text-lg font-extrabold text-forest-text">{tenant.userCount ?? '—'}</div>
                    <div className="text-[10px] text-olive-detail font-semibold">Users</div>
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-forest-text">{tenant.applicationCount ?? '—'}</div>
                    <div className="text-[10px] text-olive-detail font-semibold">Applications</div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-forest-text/5 pt-3 text-[10px] font-mono text-olive-detail">
                  <span>Plan: {tenant.plan?.toUpperCase() || 'STANDARD'}</span>
                  <span className="flex items-center gap-1"><Clock size={10} /> {new Date(tenant.createdAt).toLocaleDateString()}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ── Platform SLA Banner ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-forest-text rounded-3xl p-8 text-sage-bg flex flex-wrap items-center justify-between gap-6 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="text-xs font-mono text-moss-accent font-bold uppercase tracking-widest mb-1">Platform SLA</div>
          <h3 className="text-2xl font-extrabold">Iriskredx Risk Engine v2</h3>
          <p className="text-sage-bg/70 text-sm mt-1">AES-256 · SOC2 Ready · RBI Digital Lending Compliant</p>
        </div>
        <div className="flex gap-8 relative z-10">
          {[
            { label: 'Decision Accuracy', value: '98.4%' },
            { label: 'API Uptime', value: '99.99%' },
            { label: 'Tenant Isolation', value: '100%' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-xl font-extrabold text-moss-accent">{s.value}</div>
              <div className="text-[10px] text-sage-bg/60 font-semibold uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-moss-accent/10 rounded-full blur-3xl" />
      </motion.div>
    </div>
  );
};
