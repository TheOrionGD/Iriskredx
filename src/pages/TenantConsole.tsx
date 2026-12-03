import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Building2, Plus, Calendar, Settings, ShieldCheck, Loader2 } from 'lucide-react';
import { useAlert } from '../contexts/AlertContext';

export const TenantConsole: React.FC = () => {
  const [tenants, setTenants] = useState<any[]>([]);
  const [newTenantName, setNewTenantName] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { showAlert } = useAlert();

  const loadTenants = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/tenants');
      const resJson = await res.json();
      if (resJson.success && resJson.data) {
        setTenants(resJson.data);
      }
    } catch (err) {
      console.error(err);
      showAlert('Failed to load tenants list.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTenants();
  }, []);

  const handleRegisterTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTenantName) {
      showAlert('Please enter an organization name.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/tenants', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: newTenantName })
      });
      const resJson = await res.json();
      if (resJson.success) {
        showAlert(`Tenant "${newTenantName}" registered successfully!`, 'success');
        setNewTenantName('');
        loadTenants();
      } else {
        showAlert('Registration failed: ' + resJson.error, 'error');
      }
    } catch (err) {
      console.error(err);
      showAlert('Failed to register tenant.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tenants Management Console</h1>
        <p className="text-olive-detail">Platform Administration panel for registering and supervising customer bank partitions.</p>
      </div>

      {/* Admin stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-sage flex items-center gap-4">
          <div className="w-12 h-12 bg-forest-text/5 text-forest-text rounded-xl flex items-center justify-center">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-olive-detail">Total Tenants</p>
            <p className="text-2xl font-bold">{tenants.length}</p>
          </div>
        </div>
        <div className="card-sage flex items-center gap-4">
          <div className="w-12 h-12 bg-moss-accent/10 text-moss-accent rounded-xl flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-olive-detail">SaaS Security Status</p>
            <p className="text-xl font-bold text-forest-text">Active Encryption</p>
          </div>
        </div>
        <div className="card-sage flex items-center gap-4">
          <div className="w-12 h-12 bg-forest-text/5 text-forest-text rounded-xl flex items-center justify-center">
            <Settings size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-olive-detail">Database Shards</p>
            <p className="text-2xl font-bold">MongoDB Atlas Cluster</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tenants List Table */}
        <div className="lg:col-span-2 card-sage space-y-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Building2 size={20} className="text-moss-accent" />
            Registered Tenants
          </h2>

          {loading ? (
            <div className="flex flex-col items-center py-12 gap-2">
              <Loader2 className="animate-spin text-moss-accent" size={32} />
              <p className="text-xs text-olive-detail">Fetching tenant indices...</p>
            </div>
          ) : tenants.length === 0 ? (
            <p className="text-sm text-olive-detail py-8 text-center">No tenants registered yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-forest-text/10 text-[10px] font-bold text-olive-detail uppercase tracking-wider">
                    <th className="pb-3 pr-4">Tenant Name</th>
                    <th className="pb-3 pr-4">Tenant ID / Key</th>
                    <th className="pb-3">Registered On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest-text/5 text-sm text-forest-text">
                  {tenants.map((t) => (
                    <tr key={t.id} className="hover:bg-forest-text/5 transition-colors">
                      <td className="py-4 pr-4 font-bold">{t.name}</td>
                      <td className="py-4 pr-4 font-mono text-xs text-olive-detail">{t.id}</td>
                      <td className="py-4 text-xs text-olive-detail flex items-center gap-1.5">
                        <Calendar size={12} />
                        {new Date(t.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Onboard Form */}
        <div className="card-sage h-fit space-y-6">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Plus size={20} className="text-moss-accent" />
            Onboard Tenant
          </h2>
          <p className="text-xs text-olive-detail leading-relaxed">
            Register a new client bank workspace. The workspace will immediately become available in the registration workspace selectors.
          </p>

          <form onSubmit={handleRegisterTenant} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-2">Organization Name</label>
              <input
                type="text"
                placeholder="e.g. Paramount Finance"
                value={newTenantName}
                onChange={(e) => setNewTenantName(e.target.value)}
                className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-primary py-3 font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? <Loader2 size={18} className="animate-spin" /> : 'Register Tenant'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
