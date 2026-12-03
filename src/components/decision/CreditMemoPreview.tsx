import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Share2, ShieldCheck, BrainCircuit, TrendingUp } from 'lucide-react';

interface CreditMemoPreviewProps {
  app?: any;
}

export const CreditMemoPreview: React.FC<CreditMemoPreviewProps> = ({ app }) => {
  // If app is not provided, fall back to Acme Manufacturing defaults
  const companyName = app?.companyName || 'Acme Manufacturing Ltd.';
  const amount = app?.amount ? `$${app.amount.toLocaleString()}` : '$2,500,000';
  const industry = app?.industry || 'Industrial Goods';
  const riskScore = app?.riskScore !== undefined ? app.riskScore : 82;
  const ratingText = riskScore > 80 ? 'Low Risk' : riskScore > 65 ? 'Moderate Risk' : 'High Risk';
  const recommendation = app?.aiRecommendationNotes || 'Strong Approval Candidate. The company demonstrates robust financial stability with a 2.4% probability of default. Management integrity is verified at 94%. Cash flow velocity is consistent with seasonal manufacturing cycles.';
  const defaultProbability = app?.defaultProbability !== undefined ? `${app.defaultProbability}%` : '2.4%';
  const confidenceLevel = app?.confidenceLevel !== undefined ? `${app.confidenceLevel}%` : '94%';
  const covenants = app?.suggestedConditions || [
    "Quarterly GST filing review required.",
    "Maintain a minimum Debt Service Coverage Ratio (DSCR) of 1.5x.",
    "Escrow account mandatory for all project-specific disbursements.",
    "Negative lien on core manufacturing assets."
  ];

  return (
    <div className="card-sage bg-white border-forest-text/20 shadow-xl p-12 max-w-4xl mx-auto font-serif text-forest-text">
      <div className="flex justify-between items-start border-b-2 border-forest-text pb-8 mb-8">
        <div>
          <h1 className="text-3xl font-bold uppercase tracking-tighter mb-2">Credit Memo</h1>
          <p className="text-sm font-sans font-bold text-olive-detail uppercase tracking-widest">Confidential • Iriskredx AI Generated</p>
        </div>
        <div className="text-right font-sans">
          <p className="text-sm font-bold">Date: {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p className="text-sm">Ref: IC-2026-{app?.id ? app.id.slice(-3) : '082'}</p>
        </div>
      </div>

      <div className="space-y-10">
        <section>
          <h2 className="text-lg font-bold uppercase border-b border-forest-text/10 pb-2 mb-4 font-sans">1. Executive Summary</h2>
          <div className="grid grid-cols-2 gap-8 font-sans">
            <div>
              <p className="text-xs text-olive-detail uppercase font-bold mb-1">Borrower</p>
              <p className="text-sm font-bold">{companyName}</p>
            </div>
            <div>
              <p className="text-xs text-olive-detail uppercase font-bold mb-1">Requested Amount</p>
              <p className="text-sm font-bold">{amount}</p>
            </div>
            <div>
              <p className="text-xs text-olive-detail uppercase font-bold mb-1">Industry</p>
              <p className="text-sm font-bold">{industry}</p>
            </div>
            <div>
              <p className="text-xs text-olive-detail uppercase font-bold mb-1">AI Risk Score</p>
              <p className="text-sm font-bold">{riskScore} / 100 ({ratingText})</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase border-b border-forest-text/10 pb-2 mb-4 font-sans">2. AI Recommendation Summary</h2>
          <div className="bg-forest-text/5 p-6 rounded-xl border border-forest-text/10 font-sans italic leading-relaxed">
            "{recommendation}"
            <div className="mt-3 text-xs text-olive-detail not-italic font-bold">
              Confidence Score: {confidenceLevel} • Default Probability: {defaultProbability}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase border-b border-forest-text/10 pb-2 mb-4 font-sans">3. Regulatory & Financial Compliance</h2>
          <div className="space-y-4 font-sans">
            <p className="text-xs text-olive-detail leading-relaxed">The following specific covenants are recommended for credit structure approval:</p>
            <ul className="list-disc pl-5 space-y-2">
              {covenants.map((cov: string, i: number) => (
                <li key={i} className="text-sm font-medium">{cov}</li>
              ))}
            </ul>
          </div>
        </section>

          {app?.creditMemo && (
            <section>
              <h2 className="text-lg font-bold uppercase border-b border-forest-text/10 pb-2 mb-4 font-sans">4. Deep Dive Evaluation</h2>
              <div className="whitespace-pre-line text-sm leading-relaxed font-sans text-olive-detail">
                {app.creditMemo.replace(/#+ .*?\n/g, '') /* strip main headings for layout clean lookup */}
              </div>
            </section>
          )}
      </div>

      <div className="mt-12 flex justify-end gap-4 font-sans print:hidden">
        <button 
          onClick={() => window.print()}
          className="btn-secondary flex items-center gap-2"
        >
          <Download size={18} />
          Print / Save PDF
        </button>
        <button 
          onClick={() => alert('Shared with Credit Committee!')}
          className="btn-primary flex items-center gap-2"
        >
          <Share2 size={18} />
          Share with Committee
        </button>
      </div>
    </div>
  );
};
