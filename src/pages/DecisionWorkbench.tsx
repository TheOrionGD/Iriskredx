import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  FileText, 
  ShieldCheck, 
  BrainCircuit,
  TrendingUp,
  DollarSign,
  Info,
  Loader2
} from 'lucide-react';
import { cn } from '../types';
import { CreditMemoPreview } from '../components/decision/CreditMemoPreview';
import { ReportExportPanel } from '../components/decision/ReportExportPanel';
import { fetchApplicationDetails, submitCreditDecision } from '../lib/axion';
import { useAlert } from '../contexts/AlertContext';

interface DecisionWorkbenchProps {
  applicationId: string;
}

export const DecisionWorkbench: React.FC<DecisionWorkbenchProps> = ({ applicationId }) => {
  const { showAlert } = useAlert();
  const [app, setApp] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Editable decision states
  const [decision, setDecision] = useState<'approve' | 'reject' | 'review' | null>(null);
  const [notes, setNotes] = useState('');
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(36);
  const [processingFee, setProcessingFee] = useState(12500);

  const loadData = async () => {
    if (!applicationId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await fetchApplicationDetails(applicationId);
      if (response.success && response.data) {
        const data = response.data;
        setApp(data);
        setDecision(data.decision || null);
        setNotes(data.decisionNotes || '');
        setInterestRate(data.interestRate || 8.5);
        setTenure(data.tenure || 36);
        setProcessingFee(data.processingFee || Math.round(data.amount * 0.005));
      }
    } catch (err) {
      console.error('Error fetching decision workbench details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [applicationId]);

  const handleSaveDecision = async () => {
    if (!decision) {
      showAlert('Please select a final credit decision (Approve, Review, or Reject).', 'error');
      return;
    }
    try {
      const response = await submitCreditDecision(applicationId, {
        decision,
        decisionNotes: notes,
        interestRate: Number(interestRate),
        tenure: Number(tenure),
        processingFee: Number(processingFee)
      });
      if (response.success) {
        showAlert('Credit decision saved successfully! Audit log and notification updated.', 'success');
        // Reload details
        const details = await fetchApplicationDetails(applicationId);
        if (details.success && details.data) {
          setApp(details.data);
        }
      } else {
        showAlert('Failed to save decision: ' + response.error, 'error');
      }
    } catch (err) {
      console.error(err);
      showAlert('Failed to save decision.', 'error');
    }
  };

  if (!applicationId) {
    return (
      <div className="card-sage text-center py-16">
        <p className="text-olive-detail text-base font-bold">No active application selected.</p>
        <p className="text-xs text-olive-detail mt-2">Please select a corporate profile from the Loan Portfolio page.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-3">
        <Loader2 className="animate-spin text-moss-accent" size={48} />
        <p className="text-sm text-olive-detail">Retrieving decision options...</p>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="card-sage text-center py-16">
        <p className="text-olive-detail">Credit workbench data could not be loaded.</p>
      </div>
    );
  }

  // Derive driver items from risk indicators
  const decisionDrivers = app.riskIndicators && app.riskIndicators.length > 0
    ? app.riskIndicators.map((ind: any) => ({
        label: ind.label,
        score: ind.score,
        weight: ind.label === 'Financial Stability' || ind.label === 'Management Strength' ? 'High' : 'Medium',
        impact: ind.score > 75 ? 'Positive' : ind.score > 50 ? 'Neutral' : 'Negative'
      }))
    : [
        { label: "Financial Health", score: app.riskScore, weight: "High", impact: app.riskScore > 75 ? "Positive" : "Neutral" }
      ];

  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analysis Column */}
        <div className="lg:col-span-2 space-y-8">
          <section className="card-sage">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <BrainCircuit size={20} className="text-moss-accent" />
              AI Recommendation Summary
            </h2>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 bg-forest-text rounded-3xl flex flex-col items-center justify-center text-sage-bg shrink-0">
                <p className="text-xs uppercase tracking-widest font-bold opacity-70 mb-1">Risk Score</p>
                <p className="text-4xl font-bold">{app.riskScore || '--'}</p>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-forest-text mb-4">{app.aiRecommendationTitle}</h3>
                <p className="text-olive-detail leading-relaxed mb-6">
                  {app.aiRecommendationNotes}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-forest-text/5 p-4 rounded-xl flex items-center gap-3">
                    <TrendingUp size={20} className="text-forest-text" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-olive-detail">Default Probability</p>
                      <p className="text-sm font-bold">{app.defaultProbability}%</p>
                    </div>
                  </div>
                  <div className="bg-forest-text/5 p-4 rounded-xl flex items-center gap-3">
                    <ShieldCheck size={20} className="text-forest-text" />
                    <div>
                      <p className="text-[10px] uppercase font-bold text-olive-detail">Confidence Level</p>
                      <p className="text-sm font-bold">{app.confidenceLevel}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Info size={20} className="text-moss-accent" />
              Key Decision Drivers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {decisionDrivers.map((driver, i) => (
                <div key={i} className="card-sage flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold">{driver.label}</p>
                    <p className="text-xs text-olive-detail mt-1">Weight: {driver.weight}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-lg font-bold",
                      driver.impact === 'Positive' ? "text-forest-text" : "text-olive-detail"
                    )}>{driver.score}%</p>
                    <p className={cn(
                      "text-[10px] uppercase font-bold",
                      driver.impact === 'Positive' ? "text-forest-text" : "text-olive-detail"
                    )}>{driver.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {app.suggestedConditions && app.suggestedConditions.length > 0 && (
            <section className="card-sage">
              <h2 className="text-xl font-bold mb-6">Suggested Loan Conditions</h2>
              <ul className="space-y-4">
                {app.suggestedConditions.map((condition: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-olive-detail">
                    <div className="w-5 h-5 bg-forest-text/5 rounded-full flex items-center justify-center text-forest-text shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    {condition}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="text-xl font-bold mb-6">Credit Memo Preview</h2>
            <CreditMemoPreview app={app} />
          </section>
        </div>

        {/* Action Column */}
        <div className="space-y-8">
          <section className="bg-forest-text text-sage-bg rounded-2xl p-6 border-none">
            <h2 className="text-xl font-bold mb-6">Final Credit Decision</h2>
            <div className="space-y-4 mb-8">
              <button 
                onClick={() => setDecision('approve')}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all",
                  decision === 'approve' ? "bg-white text-forest-text border-white" : "border-white/20 hover:bg-white/10"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  decision === 'approve' ? "bg-forest-text text-sage-bg" : "bg-white/10"
                )}>
                  <CheckCircle2 size={24} />
                </div>
                <div className="text-left">
                  <p className="font-bold">Approve Loan</p>
                  <p className="text-[10px] opacity-70">Proceed with disbursement</p>
                </div>
              </button>

              <button 
                onClick={() => setDecision('review')}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all",
                  decision === 'review' ? "bg-white text-forest-text border-white" : "border-white/20 hover:bg-white/10"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  decision === 'review' ? "bg-forest-text text-sage-bg" : "bg-white/10"
                )}>
                  <AlertTriangle size={24} />
                </div>
                <div className="text-left">
                  <p className="font-bold">Review Further</p>
                  <p className="text-[10px] opacity-70">Request more documents</p>
                </div>
              </button>

              <button 
                onClick={() => setDecision('reject')}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all",
                  decision === 'reject' ? "bg-white text-forest-text border-white" : "border-white/20 hover:bg-white/10"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  decision === 'reject' ? "bg-forest-text text-sage-bg" : "bg-white/10"
                )}>
                  <XCircle size={24} />
                </div>
                <div className="text-left">
                  <p className="font-bold">Reject Loan</p>
                  <p className="text-[10px] opacity-70">Decline application</p>
                </div>
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs opacity-70 uppercase tracking-widest font-bold">Decision Notes</p>
              <textarea 
                placeholder="Add your final comments here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-white/20 outline-none min-h-[120px]"
              />
              <button 
                onClick={handleSaveDecision}
                className="w-full btn-primary bg-sage-bg text-forest-text py-4 font-bold flex items-center justify-center gap-2"
              >
                <FileText size={20} />
                Save Decision
              </button>
            </div>
          </section>

          <ReportExportPanel companyName={app.companyName} />

          <section className="card-sage">
            <h3 className="font-bold mb-4">Loan Terms Structure</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-olive-detail">Requested Amount</span>
                <span className="text-sm font-bold">${app.amount?.toLocaleString()}</span>
              </div>
              <div className="flex flex-col gap-1.5 py-2 border-y border-forest-text/5">
                <span className="text-xs text-olive-detail uppercase font-bold">Interest Rate (% p.a.)</span>
                <input 
                  type="number" 
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                  className="bg-white/40 border border-forest-text/10 rounded-lg px-3 py-2 text-sm text-forest-text focus:ring-1 focus:ring-moss-accent outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5 py-2 border-b border-forest-text/5">
                <span className="text-xs text-olive-detail uppercase font-bold">Tenure (Months)</span>
                <input 
                  type="number" 
                  value={tenure}
                  onChange={(e) => setTenure(parseInt(e.target.value))}
                  className="bg-white/40 border border-forest-text/10 rounded-lg px-3 py-2 text-sm text-forest-text focus:ring-1 focus:ring-moss-accent outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5 py-2 border-b border-forest-text/5">
                <span className="text-xs text-olive-detail uppercase font-bold">Processing Fee ($)</span>
                <input 
                  type="number" 
                  value={processingFee}
                  onChange={(e) => setProcessingFee(parseInt(e.target.value))}
                  className="bg-white/40 border border-forest-text/10 rounded-lg px-3 py-2 text-sm text-forest-text focus:ring-1 focus:ring-moss-accent outline-none"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
