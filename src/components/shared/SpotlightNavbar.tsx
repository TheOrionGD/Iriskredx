import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { fetchApplicationDetails } from '../../lib/axion';
import { SpotlightModal } from './SpotlightModal';

export const SpotlightNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const { user, userProfile, logout } = useAuth();
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const loadAppName = async () => {
        try {
          const res = await fetchApplicationDetails(id);
          if (res.success && res.data) {
            setCompanyName(res.data.companyName);
          }
        } catch (err) {
          console.error('Failed to load application name:', err);
        }
      };
      loadAppName();
    } else {
      setCompanyName('');
    }
  }, [id]);

  // Global keyboard shortcut: Ctrl+K / Cmd+K / "/"
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSignOut = async () => {
    await logout();
    navigate('/login');
  };

  const userInitials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : user?.email ? user.email.substring(0, 2).toUpperCase() : 'CO';

  return (
    <>
      {/* ── Floating Spotlight Trigger ── fixed bottom-right, no header bar ── */}
      <div className="fixed bottom-6 right-6 z-[200] flex items-center gap-2">

        {/* Profile / Sign-in pill */}
        <div className="relative">
          {user ? (
            <>
              <button
                onClick={() => setProfileDropdownOpen(prev => !prev)}
                title={user.displayName || user.email || 'Profile'}
                className="w-10 h-10 rounded-full bg-forest-text text-sage-bg text-xs font-bold flex items-center justify-center shadow-xl hover:ring-2 hover:ring-moss-accent transition-all"
              >
                {userInitials}
              </button>

              {/* Profile dropdown — opens upward */}
              {profileDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setProfileDropdownOpen(false)}
                  />
                  <div className="absolute bottom-14 right-0 w-56 bg-sage-bg border border-forest-text/10 rounded-2xl shadow-2xl p-3 z-20 flex flex-col space-y-1">
                    <div className="px-2.5 py-2 border-b border-forest-text/5 mb-1">
                      <p className="text-xs font-bold text-forest-text truncate">
                        {user?.displayName || 'Credit Officer'}
                      </p>
                      <p className="text-[10px] text-olive-detail truncate mt-0.5">
                        {user?.email || 'officer@iriskredx.com'}
                      </p>
                      {companyName && (
                        <p className="text-[10px] text-moss-accent font-bold uppercase tracking-wider mt-0.5">
                          {companyName}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => { setProfileDropdownOpen(false); navigate('/dashboard/loan-portfolio'); }}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-xs text-forest-text hover:bg-forest-text/5 font-medium transition-all"
                    >
                      Loan Portfolio
                    </button>
                    <button
                      onClick={() => { setProfileDropdownOpen(false); navigate('/dashboard/new-application'); }}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-xs text-forest-text hover:bg-forest-text/5 font-medium transition-all"
                    >
                      New Application
                    </button>

                    {userProfile?.role === 'super_admin' && (
                      <button
                        onClick={() => { setProfileDropdownOpen(false); navigate('/dashboard/tenants-manager'); }}
                        className="w-full text-left px-2.5 py-2 rounded-xl text-xs text-forest-text hover:bg-forest-text/5 font-bold transition-all"
                      >
                        Tenants Manager
                      </button>
                    )}

                    <button
                      onClick={() => { setProfileDropdownOpen(false); handleSignOut(); }}
                      className="w-full text-left px-2.5 py-2 rounded-xl text-xs text-orange-800 hover:bg-orange-800/5 font-bold transition-all flex items-center gap-2"
                    >
                      <LogOut size={13} />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 bg-forest-text text-sage-bg rounded-full text-xs font-bold shadow-xl hover:bg-forest-text/90 transition-all"
            >
              Sign In
            </button>
          )}
        </div>

        {/* ⌘K Spotlight pill */}
        <button
          onClick={() => setIsOpen(true)}
          title="Open Spotlight (⌘K or /)"
          className="flex items-center gap-2 bg-forest-text text-sage-bg pl-3 pr-2.5 py-2.5 rounded-full shadow-2xl shadow-forest-text/30 hover:bg-forest-text/90 hover:shadow-forest-text/50 hover:scale-105 transition-all text-xs font-bold select-none group"
        >
          <Search size={14} className="text-moss-accent" />
          <span className="hidden sm:inline text-sage-bg/80">Search</span>
          <span className="flex items-center gap-0.5 text-[9px] font-mono text-sage-bg/40 group-hover:text-moss-accent transition-colors">
            <span className="px-1 py-0.5 rounded bg-white/10">⌘K</span>
          </span>
        </button>
      </div>

      {/* Spotlight Command Modal */}
      <SpotlightModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        activeAppId={id || ''}
      />
    </>
  );
};
