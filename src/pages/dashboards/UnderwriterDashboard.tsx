import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  FileText, Clock, CheckCircle2, AlertTriangle, ArrowRight,
  BrainCircuit, TrendingUp, Zap, BarChart3, Activity, ShieldAlert
} from 'lucide-react';
import { TenantBadge } from '../../components/dashboard/TenantBadge';
import { useAuth } from '../../contexts/AuthContext';

interface Application {
  _id: string;
  companyName: string;
  status: string;
  riskScore?: number;
  submittedAt?: string;
  loanAmount?: number;
}

const statusChip: Record<string, string> = {
  submitted: 'bg-sky-700/10 text-sky-700 border-sky-700/20',
  under_review: 'bg-amber-700/10 text-amber-700 border-amber-700/20',
  processing: 'bg-moss-accent/10 text-moss-accent border-moss-accent/20',
  approved: 'bg-moss-accent/15 text-moss-accent border-moss-accent/30',
  rejected: 'bg-orange-800/10 text-orange-800 border-orange-800/20',
};

export const UnderwriterDashboard: React.FC = () => {
  const { user, userProfile } = useAuth();
  const navigate = useNavigate();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const tenantId = userProfile?.tenantId || '—';

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await fetch('/api/applications');
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setApps(json.data);
        }
      } catch {
        // silently handle
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  const queue = apps.filter(a => ['submitted', 'under_review', 'processing'].includes(a.status));
  const highRisk = apps.filter(a => (a.riskScore ?? 0) >= 70);
  const decidedThisMonth = apps.filter(a => ['approved', 'rejected'].includes(a.status));

  const stats = [
    { label: 'Pending Sign-Off', value: queue.length, icon: Clock, color: 'text-amber-700' },
    { label: 'High Risk Flags', value: highRisk.length, icon: ShieldAlert, color: 'text-orange-800' },
    { label: 'Decided (Month)', value: decidedThisMonth.length, icon: CheckCircle2, color: 'text-moss-accent' },
    { label: 'Avg Risk Score', value: apps.length ? Math.round(apps.reduce((s, a) => s + (a.riskScore ?? 0), 0) / apps.length) : '—', icon: Activity, color: 'text-sky-700' },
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
          role="underwriter"
          tenantId={tenantId}
          displayName={user?.displayName || user?.email || 'Underwriter'}
        />
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
            Underwriter Workbench
          </h1>
          <p className="text-olive-detail mt-1 text-sm">
            Your decision queue · Risk signals · Analysis tools
          </p>
        </div>
      </motion.div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white/80 border border-forest-text/10 rounded-2xl p-6 flex flex-col gap-3"
          >
            <div className={`w-10 h-10 rounded-xl bg-forest-text/5 flex items-center justify-center ${s.color}`}>
              <s.icon size={20} />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-forest-text">{s.value}</div>
              <div className="text-xs text-olive-detail font-semibold mt-0.5">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Decision Queue ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold tracking-tight">Decision Queue</h2>
          <button
            onClick={() => navigate('/dashboard/loan-portfolio')}
            className="text-xs font-bold text-moss-accent flex items-center gap-1 hover:underline"
          >
            View All <ArrowRight size={13} />
          </button>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white/80 border border-forest-text/10 rounded-2xl p-5 h-20 animate-pulse" />
            ))}
          </div>
        ) : queue.length === 0 ? (
          <div className="bg-white/60 border border-forest-text/10 rounded-2xl p-10 text-center">
            <CheckCircle2 size={32} className="text-moss-accent mx-auto mb-3" />
            <p className="text-sm font-bold text-forest-text">Queue is clear!</p>
            <p className="text-xs text-olive-detail mt-1">No applications pending your review.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {queue.slice(0, 8).map((app, i) => (
              <motion.div
                key={app._id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
                className="bg-white/80 border border-forest-text/10 rounded-2xl p-5 flex items-center justify-between gap-4 hover:shadow-md hover:border-moss-accent/30 transition-all group cursor-pointer"
                onClick={() => navigate(`/dashboard/credit-analysis/${app._id}`)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-forest-text text-sage-bg flex items-center justify-center text-xs font-extrabold flex-shrink-0">
                    {app.companyName?.substring(0, 2).toUpperCase() || 'CO'}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-forest-text">{app.companyName || 'Unnamed Company'}</p>
                    <p className="text-[10px] text-olive-detail font-mono mt-0.5">{app._id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  {app.riskScore !== undefined && (
                    <div className="text-right hidden sm:block">
                      <div className={`text-sm font-extrabold ${app.riskScore >= 70 ? 'text-orange-800' : app.riskScore >= 40 ? 'text-amber-700' : 'text-moss-accent'}`}>
                        {app.riskScore}
                      </div>
                      <div className="text-[10px] text-olive-detail">Risk Score</div>
                    </div>
                  )}
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase ${statusChip[app.status] || ''}`}>
                    {app.status?.replace('_', ' ')}
                  </span>
                  <ArrowRight size={14} className="text-moss-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ── Tools ── */}
      <div className="space-y-4">
        <h2 className="text-lg font-extrabold tracking-tight">Analysis Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Risk Explorer', desc: 'Deep-dive into risk signals, cash flow anomalies, and SHAP attributions', icon: BrainCircuit, path: '/dashboard/loan-portfolio', accent: 'hover:border-sky-700/40' },
            { label: 'Decision Workbench', desc: 'Final credit decision with explainable AI audit memo generation', icon: Zap, path: '/dashboard/loan-portfolio', accent: 'hover:border-moss-accent/40' },
            { label: 'AI Module Monitor', desc: 'View all 10 risk engine outputs and model confidence levels', icon: Activity, path: '/dashboard/loan-portfolio', accent: 'hover:border-amber-700/40' },
            { label: 'Loan Portfolio', desc: 'Browse your tenant\'s full application history and status board', icon: BarChart3, path: '/dashboard/loan-portfolio', accent: 'hover:border-forest-text/30' },
          ].map((tool, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.07 }}
              onClick={() => navigate(tool.path)}
              className={`bg-white/80 border border-forest-text/10 ${tool.accent} rounded-2xl p-6 text-left flex flex-col gap-3 group hover:shadow-lg transition-all`}
            >
              <tool.icon size={20} className="text-forest-text group-hover:text-moss-accent transition-colors" />
              <div>
                <div className="font-bold text-sm">{tool.label}</div>
                <div className="text-xs text-olive-detail mt-1 leading-relaxed">{tool.desc}</div>
              </div>
              <ArrowRight size={13} className="text-moss-accent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};
