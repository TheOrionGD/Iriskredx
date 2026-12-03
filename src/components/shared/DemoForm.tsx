import React, { useState } from 'react';
import { useAlert } from '../../contexts/AlertContext';
import { Building2, Loader2, ShieldCheck } from 'lucide-react';

export const DemoForm: React.FC = () => {
    const { showAlert } = useAlert();

    const [formData, setFormData] = useState({
        organization: '',
        email: '',
        volume: '100 - 500 applications/month',
        policy: 'Commercial & SME Lending'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.organization || !formData.email) {
            showAlert('Please enter your organization name and official contact email.', 'error');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/tenants', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.organization,
                    contactEmail: formData.email,
                    volume: formData.volume,
                    policy: formData.policy,
                    status: 'requested'
                })
            });

            const data = await response.json();

            if (data.success) {
                showAlert('Tenant service request submitted successfully! Our deployment engineers will provision your partition.', 'success');
                setFormData({
                    organization: '',
                    email: '',
                    volume: '100 - 500 applications/month',
                    policy: 'Commercial & SME Lending'
                });
            } else {
                showAlert(data.error || 'Unable to process tenant request right now.', 'error');
            }
        } catch (err) {
            showAlert('Unable to connect to service provisioning server.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-forest-text/10 shadow-xl max-w-md w-full relative overflow-hidden text-left">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-moss-accent/10 rounded-xl text-moss-accent">
                    <Building2 size={24} />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-forest-text tracking-tight">Request Tenant Partition</h3>
                    <p className="text-xs text-olive-detail">Enterprise service onboarding</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-bold text-olive-detail uppercase tracking-wider mb-1">Organization / Bank Name</label>
                    <input
                        type="text"
                        disabled={isSubmitting}
                        value={formData.organization}
                        onChange={(e) => setFormData(p => ({ ...p, organization: e.target.value }))}
                        className="w-full bg-sage-bg/50 border border-forest-text/10 rounded-xl px-4 py-3 text-forest-text focus:outline-none focus:border-moss-accent focus:ring-1 focus:ring-moss-accent transition-all disabled:opacity-50 text-sm font-medium"
                        placeholder="e.g., Apex Commercial Bank"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-olive-detail uppercase tracking-wider mb-1">Official Contact Email</label>
                    <input
                        type="email"
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                        className="w-full bg-sage-bg/50 border border-forest-text/10 rounded-xl px-4 py-3 text-forest-text focus:outline-none focus:border-moss-accent focus:ring-1 focus:ring-moss-accent transition-all disabled:opacity-50 text-sm font-medium"
                        placeholder="e.g., officer@apexbank.com"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-olive-detail uppercase tracking-wider mb-1">Monthly Application Volume</label>
                    <select
                        disabled={isSubmitting}
                        value={formData.volume}
                        onChange={(e) => setFormData(p => ({ ...p, volume: e.target.value }))}
                        className="w-full bg-sage-bg/50 border border-forest-text/10 rounded-xl px-4 py-3 text-forest-text focus:outline-none focus:border-moss-accent focus:ring-1 focus:ring-moss-accent transition-all disabled:opacity-50 text-sm font-medium"
                    >
                        <option value="100 - 500 applications/month">100 - 500 applications/month</option>
                        <option value="500 - 2,500 applications/month">500 - 2,500 applications/month</option>
                        <option value="2,500+ Enterprise Tier">2,500+ Enterprise Tier</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-bold text-olive-detail uppercase tracking-wider mb-1">Primary Credit Policy</label>
                    <select
                        disabled={isSubmitting}
                        value={formData.policy}
                        onChange={(e) => setFormData(p => ({ ...p, policy: e.target.value }))}
                        className="w-full bg-sage-bg/50 border border-forest-text/10 rounded-xl px-4 py-3 text-forest-text focus:outline-none focus:border-moss-accent focus:ring-1 focus:ring-moss-accent transition-all disabled:opacity-50 text-sm font-medium"
                    >
                        <option value="Commercial & SME Lending">Commercial & SME Lending</option>
                        <option value="Retail & Consumer Credit">Retail & Consumer Credit</option>
                        <option value="Syndicated Corporate Debt">Syndicated Corporate Debt</option>
                        <option value="Universal Banking">Universal Banking</option>
                    </select>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all bg-forest-text text-sage-bg hover:bg-forest-text/90 shadow-lg shadow-forest-text/20"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                <span>Provisioning Request...</span>
                            </>
                        ) : (
                            <>
                                <ShieldCheck size={20} className="text-moss-accent" />
                                <span>Submit Tenant Request</span>
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};
