import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { fetchReferenceData } from '../lib/axion';
import { useAlert } from '../contexts/AlertContext';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  Phone,
  Chrome,
  KeyRound,
  Loader2,
  BrainCircuit,
  ArrowRight,
  Building2,
  Users
} from 'lucide-react';

export const Login: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'email' | 'phone' | 'google'>('email');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  // Email form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  // Tenant / Role selection states (for registration)
  const [tenantsList, setTenantsList] = useState<any[]>([]);
  const [selectedTenantId, setSelectedTenantId] = useState('');
  const [createNewTenant, setCreateNewTenant] = useState(false);
  const [newTenantName, setNewTenantName] = useState('');
  const [selectedRole, setSelectedRole] = useState<'credit_officer' | 'underwriter' | 'super_admin'>('credit_officer');
  const [roleOptions, setRoleOptions] = useState<{id: string, label: string}[]>([]);

  // Phone form states
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  const { showAlert } = useAlert();
  const navigate = useNavigate();

  // Load registered tenants dropdown
  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch('/api/tenants');
        const resJson = await res.json();
        if (resJson.success && resJson.data) {
          setTenantsList(resJson.data);
          if (resJson.data.length > 0) {
            setSelectedTenantId(resJson.data[0].id);
          }
        }
        const rolesRes = await fetchReferenceData('roles');
        if (rolesRes.success && rolesRes.data) {
          setRoleOptions(rolesRes.data);
        }
      } catch (err) {
        console.error('Failed to load data:', err);
      }
    };
    if (isRegister) {
      loadData();
    }
  }, [isRegister]);

  useEffect(() => {
    return () => {
      if ((window as any).recaptchaVerifier) {
        try {
          (window as any).recaptchaVerifier.clear();
          (window as any).recaptchaVerifier = null;
        } catch (e) {
          console.error(e);
        }
      }
    };
  }, []);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showAlert('Please fill in all fields.', 'error');
      return;
    }
    setLoading(true);
    try {
      if (isRegister) {
        if (!displayName) {
          showAlert('Please enter your name.', 'error');
          setLoading(false);
          return;
        }
        if (createNewTenant && !newTenantName) {
          showAlert('Please enter the name of your new organization.', 'error');
          setLoading(false);
          return;
        }

        // Store registration values temporarily on window for AuthContext listener
        (window as any)._pendingRole = selectedRole;
        if (selectedRole === 'super_admin') {
          (window as any)._pendingTenantId = 'platform-operator';
        } else if (createNewTenant) {
          (window as any)._pendingTenantName = newTenantName;
          (window as any)._pendingTenantId = '';
        } else {
          (window as any)._pendingTenantId = selectedTenantId;
          (window as any)._pendingTenantName = '';
        }

        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName });
        await auth.currentUser?.reload();
        showAlert('Registration completed!', 'success');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        showAlert('Logged in successfully!', 'success');
      }
      navigate('/dashboard/loan-portfolio');
    } catch (err: any) {
      console.error(err);
      showAlert(err.message || 'Authentication failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      showAlert('Logged in with Google!', 'success');
      navigate('/dashboard/loan-portfolio');
    } catch (err: any) {
      console.error(err);
      showAlert(err.message || 'Google login failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const setupRecaptcha = () => {
    try {
      if ((window as any).recaptchaVerifier) return;
      (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {
          console.log('reCAPTCHA solved');
        }
      });
    } catch (err) {
      console.error('Failed to initialize reCAPTCHA:', err);
    }
  };

  const handlePhoneSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) {
      showAlert('Please enter a valid phone number (+ prefix).', 'error');
      return;
    }
    setLoading(true);
    try {
      setupRecaptcha();
      const appVerifier = (window as any).recaptchaVerifier;
      if (!appVerifier) {
        showAlert('reCAPTCHA failed to initialize.', 'error');
        setLoading(false);
        return;
      }
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      setConfirmationResult(confirmation);
      setOtpSent(true);
      showAlert('Verification code sent!', 'success');
    } catch (err: any) {
      console.error(err);
      showAlert(err.message || 'Failed to send verification code.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || !confirmationResult) {
      showAlert('Please enter the verification code.', 'error');
      return;
    }
    setLoading(true);
    try {
      await confirmationResult.confirm(otpCode);
      showAlert('Verification completed!', 'success');
      navigate('/dashboard/loan-portfolio');
    } catch (err: any) {
      console.error(err);
      showAlert(err.message || 'Verification code invalid.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-sage-bg text-forest-text relative">
      {/* reCAPTCHA target */}
      <div id="recaptcha-container" className="absolute top-0 left-0 hidden pointer-events-none"></div>

      {/* Left Column: Side Branding Panel */}
      <div className="bg-forest-text text-sage-bg p-12 lg:p-24 flex flex-col justify-between relative overflow-hidden min-h-[350px] lg:min-h-screen">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-moss-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
            <BrainCircuit className="text-moss-accent w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">Iriskredx</span>
        </div>

        <div className="my-auto space-y-6 relative z-10 py-16">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
            Multi-Tenant Credit Intelligence
          </h1>
          <p className="text-sage-bg/70 leading-relaxed text-base max-w-md">
            Decentralized assessment environment for underwriters and financial institutions. Securely partition borrower assets, GST parameters, and decision criteria.
          </p>
        </div>

        <div className="relative z-10 text-xs text-sage-bg/50">
          © 2026 Iriskredx SaaS Platform.
        </div>
      </div>

      {/* Right Column: Dynamic Credentials Login Form */}
      <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-sage-bg">
        <div className="max-w-md w-full mx-auto space-y-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight mb-2">
              {isRegister ? 'Register Account' : 'Sign In'}
            </h2>
            <p className="text-sm text-olive-detail">
              {isRegister ? 'Create a secure user profile and configure organization access.' : 'Access your tenant workspace and credit profiles.'}
            </p>
          </div>

          {/* Tab Pill Headers */}
          {!isRegister && (
            <div className="flex bg-forest-text/5 p-1 rounded-xl gap-1">
              <button
                onClick={() => { setActiveTab('email'); setOtpSent(false); }}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'email' ? 'bg-forest-text text-sage-bg shadow-sm' : 'text-olive-detail hover:bg-forest-text/5'
                  }`}
              >
                <Mail size={16} />
                Email
              </button>
              <button
                onClick={() => setActiveTab('phone')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'phone' ? 'bg-forest-text text-sage-bg shadow-sm' : 'text-olive-detail hover:bg-forest-text/5'
                  }`}
              >
                <Phone size={16} />
                Phone OTP
              </button>
              <button
                onClick={() => { setActiveTab('google'); setOtpSent(false); }}
                className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${activeTab === 'google' ? 'bg-forest-text text-sage-bg shadow-sm' : 'text-olive-detail hover:bg-forest-text/5'
                  }`}
              >
                <Chrome size={16} />
                Google
              </button>
            </div>
          )}

          <div className="space-y-6">
            {(activeTab === 'email' || isRegister) && (
              <form onSubmit={handleEmailAuth} className="space-y-4">
                {isRegister && (
                  <>
                    {/* User display name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-2">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                      />
                    </div>

                    {/* Role Selection */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-2 flex items-center gap-1.5">
                        <Users size={14} />
                        Assigned System Role
                      </label>
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value as any)}
                        className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none font-medium"
                      >
                        {roleOptions.map(r => (
                          <option key={r.id} value={r.id}>{r.label}</option>
                        ))}
                        {roleOptions.length === 0 && (
                          <>
                            <option value="credit_officer">Credit Officer (Read-only analytics)</option>
                            <option value="underwriter">Underwriter (Approve / Reject loans)</option>
                            <option value="super_admin">Platform Super Admin (Service Provider)</option>
                          </>
                        )}
                      </select>
                    </div>

                    {/* Tenant selection if not super admin */}
                    {selectedRole !== 'super_admin' && (
                      <div className="space-y-3">
                        <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-1 flex items-center gap-1.5">
                          <Building2 size={14} />
                          Organization Tenant
                        </label>
                        <div className="flex gap-4">
                          <label className="flex items-center gap-2 text-xs font-bold text-forest-text cursor-pointer">
                            <input
                              type="radio"
                              checked={!createNewTenant}
                              onChange={() => setCreateNewTenant(false)}
                              className="accent-forest-text"
                            />
                            Join Existing
                          </label>
                          <label className="flex items-center gap-2 text-xs font-bold text-forest-text cursor-pointer">
                            <input
                              type="radio"
                              checked={createNewTenant}
                              onChange={() => setCreateNewTenant(true)}
                              className="accent-forest-text"
                            />
                            Register New
                          </label>
                        </div>

                        {!createNewTenant ? (
                          <select
                            value={selectedTenantId}
                            onChange={(e) => setSelectedTenantId(e.target.value)}
                            className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none font-medium text-sm"
                          >
                            {tenantsList.map(t => (
                              <option key={t.id} value={t.id}>{t.name}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="text"
                            placeholder="e.g. Apex Commercial Bank"
                            value={newTenantName}
                            onChange={(e) => setNewTenantName(e.target.value)}
                            className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                          />
                        )}
                      </div>
                    )}
                  </>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="officer@bank.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-2">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-4 font-bold flex items-center justify-center gap-2 mt-6 cursor-pointer"
                >
                  {loading ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>
                      {isRegister ? 'Register Workspace' : 'Sign In'}
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                <div className="text-center pt-4">
                  <button
                    type="button"
                    onClick={() => { setIsRegister(!isRegister); setActiveTab('email'); }}
                    className="text-xs font-bold text-moss-accent hover:underline"
                  >
                    {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                  </button>
                </div>
              </form>
            )}

            {!isRegister && activeTab === 'phone' && (
              <div className="space-y-4">
                {!otpSent ? (
                  <form onSubmit={handlePhoneSendOtp} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-2">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+919876543210"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full bg-white/50 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary py-4 font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? <Loader2 size={20} className="animate-spin" /> : 'Send OTP verification'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handlePhoneVerifyOtp} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-olive-detail mb-2">OTP Verification Code</label>
                      <div className="relative">
                        <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-olive-detail" size={18} />
                        <input
                          type="text"
                          placeholder="123456"
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          className="w-full bg-white/50 border border-forest-text/10 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary py-4 font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? <Loader2 size={20} className="animate-spin" /> : 'Verify Code & Sign In'}
                    </button>

                    <div className="text-center pt-2">
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="text-xs font-bold text-olive-detail hover:underline"
                      >
                        Edit Phone Number
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {!isRegister && activeTab === 'google' && (
              <div className="space-y-4 py-8">
                <p className="text-sm text-center text-olive-detail max-w-xs mx-auto mb-6">
                  Sign in instantly using your Google credentials.
                </p>

                <button
                  onClick={handleGoogleAuth}
                  disabled={loading}
                  className="w-full btn-secondary py-4 font-bold flex items-center justify-center gap-3 cursor-pointer"
                >
                  {loading ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <>
                      <Chrome size={20} />
                      Continue with Google
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
