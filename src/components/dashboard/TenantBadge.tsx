import React from 'react';
import { ShieldCheck, Building2, User, Crown, BrainCircuit } from 'lucide-react';

type Role = 'super_admin' | 'tenant_admin' | 'underwriter' | 'credit_officer';

interface TenantBadgeProps {
  role: Role;
  tenantId?: string;
  tenantName?: string;
  displayName?: string;
}

const roleConfig: Record<Role, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  super_admin: {
    label: 'Super Admin',
    icon: Crown,
    color: 'text-amber-700',
    bg: 'bg-amber-700/10 border-amber-700/20',
  },
  tenant_admin: {
    label: 'Tenant Admin',
    icon: Building2,
    color: 'text-moss-accent',
    bg: 'bg-moss-accent/10 border-moss-accent/20',
  },
  underwriter: {
    label: 'Underwriter',
    icon: BrainCircuit,
    color: 'text-sky-700',
    bg: 'bg-sky-700/10 border-sky-700/20',
  },
  credit_officer: {
    label: 'Credit Officer',
    icon: User,
    color: 'text-olive-detail',
    bg: 'bg-forest-text/5 border-forest-text/10',
  },
};

export const TenantBadge: React.FC<TenantBadgeProps> = ({
  role,
  tenantId,
  tenantName,
  displayName,
}) => {
  const cfg = roleConfig[role] || roleConfig.credit_officer;
  const Icon = cfg.icon;

  return (
    <div className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl border ${cfg.bg} w-fit`}>
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${cfg.bg} ${cfg.color}`}>
        <Icon size={15} />
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`text-[11px] font-extrabold uppercase tracking-widest ${cfg.color}`}>
          {cfg.label}
        </span>
        {displayName && (
          <span className="text-xs text-forest-text font-semibold">{displayName}</span>
        )}
      </div>
      {(tenantId || tenantName) && (
        <>
          <div className="w-px h-5 bg-forest-text/10" />
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={12} className="text-moss-accent" />
            <div className="flex flex-col leading-tight">
              {tenantName && (
                <span className="text-[11px] font-bold text-forest-text">{tenantName}</span>
              )}
              {tenantId && (
                <span className="text-[10px] font-mono text-olive-detail">ID: {tenantId}</span>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
