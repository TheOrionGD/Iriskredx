import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Building2, 
  Compass, 
  LayoutDashboard, 
  PlusCircle, 
  Activity, 
  CheckSquare, 
  Database,
  LogOut,
  Bell,
  X,
  User,
  ArrowRight,
  Cpu,
  BrainCircuit,
  ShieldCheck,
  Lock
} from 'lucide-react';
import { cn } from '../../types';
import { fetchApplications } from '../../lib/axion';
import { useAuth } from '../../contexts/AuthContext';

interface SpotlightModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeAppId: string;
}

export const SpotlightModal: React.FC<SpotlightModalProps> = ({ isOpen, onClose, activeAppId }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [applications, setApplications] = useState<any[]>([]);
  const { logout, userProfile } = useAuth();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);

      // Load live applications list from database
      const loadApps = async () => {
        try {
          const res = await fetchApplications();
          if (res.success && res.data) {
            setApplications(res.data);
          }
        } catch (err) {
          console.error(err);
        }
      };
      loadApps();
    }
  }, [isOpen]);

  // Static Views navigation list
  const views = [
    { title: 'Platform Specs & Policies Overview', path: '/platform-overview', icon: Cpu, desc: 'Public documentation, AI risk engine specs, data privacy rules' },
    { title: 'AI Risk Intelligence Engine', path: '/platform-overview#ai-risk-intelligence-engine', icon: BrainCircuit, desc: '99.4% Anomaly detection accuracy & SHAP XAI explainability' },
    { title: 'Credit Decision Modules', path: '/platform-overview#credit-decision-modules', icon: ShieldCheck, desc: 'Automated underwriting memos & risk-adjusted pricing' },
    { title: 'Financial Data Connectors', path: '/platform-overview#financial-data-connectors', icon: Database, desc: '60+ Institutional APIs: GSTN, Account Aggregator, MCA 21' },
    { title: 'Compliance & Audit Monitoring', path: '/platform-overview#compliance-and-audit-monitoring', icon: CheckSquare, desc: 'Immutable cryptographic lineage and RBI digital lending rules' },
    { title: 'Enterprise Security Architecture', path: '/platform-overview#enterprise-security', icon: Lock, desc: 'Strict multi-tenant isolation, AES-256, and RBAC guards' },
    { title: 'About Iriskredx', path: '/platform-overview#about-iriskredx', icon: Building2, desc: 'Transforming corporate and commercial credit analysis' },
    { title: 'AI Research & Labs', path: '/platform-overview#ai-research', icon: Activity, desc: 'Breakthroughs in Explainable AI and synthetic stress testing' },
    { title: 'Technology & Innovation', path: '/platform-overview#technology-and-innovation', icon: Cpu, desc: 'Cloud-native asynchronous microservices and document clustering' },
    { title: 'Careers at Iriskredx', path: '/platform-overview#careers', icon: User, desc: 'Open quantitative modeler and principal engineering roles' },
    { title: 'Contact Enterprise Sales & Support', path: '/platform-overview#contact', icon: Bell, desc: 'Connect with security, compliance, and institutional onboarding' },
    { title: 'Privacy Policy & Data Protection', path: '/platform-overview#privacy-policy', icon: Search, desc: 'Strict data partitioning, statutory retention, zero monetization' },
    { title: 'Loan Portfolio', path: '/dashboard/loan-portfolio', icon: Building2, desc: 'Manage and monitor borrower applications' },
    { title: 'New Application Intake', path: '/dashboard/new-application', icon: PlusCircle, desc: 'Submit a new corporate loan application' },
    { title: 'Credit Analysis Dashboard', path: activeAppId ? `/dashboard/credit-analysis/${activeAppId}` : '/dashboard/loan-portfolio', icon: LayoutDashboard, desc: 'View current credit assessment snapshot' },
    { title: 'Risk Explorer Matrix', path: activeAppId ? `/dashboard/risk-explorer/${activeAppId}` : '/dashboard/loan-portfolio', icon: Compass, desc: 'Explore risk radar, trends, and simulations' },
    { title: 'Decision Workbench Audit', path: activeAppId ? `/dashboard/decision-workbench/${activeAppId}` : '/dashboard/loan-portfolio', icon: CheckSquare, desc: 'Review analysis metrics and save final credit decisions' },
    { title: 'AI Module Monitor', path: activeAppId ? `/dashboard/ai-model-monitor/${activeAppId}` : '/dashboard/loan-portfolio', icon: Activity, desc: 'Check performance status of the 10 intelligence engines' },
    { title: 'Intelligence Connectors', path: '/dashboard/intelligence-sources', icon: Database, desc: 'Configure GST, tax, and ledger data connections' }
  ];

  if (userProfile?.role === 'super_admin') {
    views.push({
      title: 'Tenants Manager Dashboard',
      path: '/dashboard/tenants-manager',
      icon: Building2,
      desc: 'Supervise registered customer bank partitions and onboard tenants'
    });
  }

  // Actions list
  const actions = [
    { title: 'Sign Out of Engine', action: 'logout', icon: LogOut, desc: 'Securely terminate your current session' }
  ];

  // Flatten and filter results dynamically
  const filteredViews = views.filter(v => v.title.toLowerCase().includes(query.toLowerCase()));
  const filteredApps = applications
    .filter(app => app.companyName.toLowerCase().includes(query.toLowerCase()))
    .map(app => ({
      title: app.companyName,
      path: `/dashboard/credit-analysis/${app.id}`,
      icon: Building2,
      desc: `Borrower • ${app.industry} • Risk Score: ${app.riskScore || '--'}/100`
    }));
  const filteredActions = actions.filter(a => a.title.toLowerCase().includes(query.toLowerCase()));

  // Combine items to enable keyboard arrow selections
  const combinedItems: Array<{ title: string; path?: string; action?: string; icon: any; desc: string }> = [
    ...filteredViews,
    ...filteredApps,
    ...filteredActions
  ];

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (isOpen && combinedItems.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => (prev + 1) % combinedItems.length);
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => (prev - 1 + combinedItems.length) % combinedItems.length);
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          handleSelect(combinedItems[selectedIndex]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, combinedItems, selectedIndex]);

  const handleSelect = async (item: typeof combinedItems[number]) => {
    if (item.action === 'logout') {
      await logout();
      navigate('/login');
    } else if (item.path) {
      navigate(item.path);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-start justify-center pt-[10vh] px-4">
        {/* Backdrop blur */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-forest-text/40 backdrop-blur-sm"
        />
        
        {/* Spotlight Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl bg-sage-bg rounded-2xl shadow-2xl border border-forest-text/10 overflow-hidden flex flex-col max-h-[75vh]"
        >
          {/* Top Search Input */}
          <div className="flex items-center px-5 py-4 border-b border-forest-text/5">
            <Search className="text-olive-detail mr-3" size={22} />
            <input
              ref={inputRef}
              className="flex-1 bg-transparent border-none outline-none text-forest-text placeholder:text-olive-detail/50 text-lg"
              placeholder="Search views, corporate borrowers or actions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded border border-forest-text/20 text-olive-detail">ESC</span>
              <button onClick={onClose} className="p-1 hover:bg-forest-text/5 rounded">
                <X size={18} className="text-olive-detail" />
              </button>
            </div>
          </div>

          {/* Results Scroller */}
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {combinedItems.length > 0 ? (
              <div className="space-y-1">
                {/* Views Section */}
                {filteredViews.length > 0 && (
                  <div>
                    <h4 className="px-3 pt-2 pb-1 text-[10px] uppercase font-bold text-olive-detail tracking-wider">Navigation Views</h4>
                    {filteredViews.map((item) => {
                      const idx = combinedItems.indexOf(item);
                      return (
                        <button
                          key={`view-${item.title}`}
                          onClick={() => handleSelect(item)}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left group",
                            idx === selectedIndex ? "bg-forest-text/10" : "hover:bg-forest-text/5"
                          )}
                        >
                          <div className={cn(
                            "w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                            idx === selectedIndex ? "bg-forest-text text-sage-bg" : "bg-forest-text/5 text-forest-text"
                          )}>
                            <item.icon size={18} />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-sm text-forest-text">{item.title}</p>
                            <p className="text-xs text-olive-detail">{item.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Borrowers Section */}
                {filteredApps.length > 0 && (
                  <div className="pt-2">
                    <h4 className="px-3 pt-2 pb-1 text-[10px] uppercase font-bold text-olive-detail tracking-wider">Borrower Accounts</h4>
                    {filteredApps.map((item) => {
                      const idx = combinedItems.indexOf(item);
                      return (
                        <button
                          key={`app-${item.title}`}
                          onClick={() => handleSelect(item)}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left group",
                            idx === selectedIndex ? "bg-forest-text/10" : "hover:bg-forest-text/5"
                          )}
                        >
                          <div className={cn(
                            "w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                            idx === selectedIndex ? "bg-moss-accent text-sage-bg" : "bg-moss-accent/10 text-moss-accent"
                          )}>
                            <item.icon size={18} />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-sm text-forest-text">{item.title}</p>
                            <p className="text-xs text-olive-detail">{item.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Actions Section */}
                {filteredActions.length > 0 && (
                  <div className="pt-2">
                    <h4 className="px-3 pt-2 pb-1 text-[10px] uppercase font-bold text-olive-detail tracking-wider">Quick Actions</h4>
                    {filteredActions.map((item) => {
                      const idx = combinedItems.indexOf(item);
                      return (
                        <button
                          key={`act-${item.title}`}
                          onClick={() => handleSelect(item)}
                          className={cn(
                            "w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left group",
                            idx === selectedIndex ? "bg-forest-text/10" : "hover:bg-forest-text/5"
                          )}
                        >
                          <div className={cn(
                            "w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                            idx === selectedIndex ? "bg-orange-800 text-white" : "bg-orange-800/10 text-orange-800"
                          )}>
                            <item.icon size={18} />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-sm text-forest-text">{item.title}</p>
                            <p className="text-xs text-olive-detail">{item.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-olive-detail text-sm">No results found for "{query}"</p>
              </div>
            )}
          </div>

          {/* Bottom Bar guides */}
          <div className="px-4 py-3 bg-forest-text/5 border-t border-forest-text/5 flex items-center justify-between text-[9px] font-bold text-olive-detail uppercase tracking-widest">
            <div className="flex gap-4">
              <span className="flex items-center gap-1"><span className="px-1 py-0.5 rounded border border-forest-text/20">↑↓</span> Navigate</span>
              <span className="flex items-center gap-1"><span className="px-1 py-0.5 rounded border border-forest-text/20">ENTER</span> Select</span>
            </div>
            <span>Iriskredx Spotlight Navigation</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
