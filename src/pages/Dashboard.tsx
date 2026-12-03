import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Info,
  Building2,
  MapPin,
  DollarSign,
  ArrowUpRight,
  BrainCircuit,
  Activity,
  Loader2
} from 'lucide-react';
import { cn } from '../types';
import { fetchApplicationDetails } from '../lib/axion';

interface DashboardProps {
  applicationId: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ applicationId }) => {
  const [app, setApp] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!applicationId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const response = await fetchApplicationDetails(applicationId);
        if (response.success && response.data) {
          setApp(response.data);
        }
      } catch (err) {
        console.error('Error fetching application details:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [applicationId]);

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
        <p className="text-sm text-olive-detail">Retrieving credit snapshot...</p>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="card-sage text-center py-16">
        <p className="text-olive-detail">Credit application data could not be loaded.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Company Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-sage flex flex-col md:flex-row gap-8 items-start md:items-center">
          <div className="w-20 h-20 bg-forest-text rounded-2xl flex items-center justify-center shrink-0">
            <Building2 className="text-sage-bg w-10 h-10" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">{app.companyName}</h1>
              <span className="px-3 py-1 bg-moss-accent/20 text-forest-text text-xs font-bold rounded-full uppercase tracking-wider">
                Active Application
              </span>
            </div>
            <div className="flex flex-wrap gap-6 text-olive-detail">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} />
                <span className="text-sm">{app.industry}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span className="text-sm">{app.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <DollarSign size={16} />
                <span className="text-sm">Request: ${(app.amount / 1000000).toFixed(1)}M</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-olive-detail uppercase font-bold tracking-widest mb-1">Risk Score</p>
            <p className="text-5xl font-bold text-forest-text">
              {app.riskScore || '--'}
              <span className="text-xl text-olive-detail">/100</span>
            </p>
          </div>
        </div>

        <div className="bg-forest-text text-sage-bg rounded-2xl p-6 border-none flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold mb-2">AI Recommendation</h3>
            <div className={cn(
              "flex items-center gap-2 mb-4",
              app.riskScore > 65 ? "text-moss-accent" : "text-orange-300"
            )}>
              <CheckCircle2 size={20} />
              <span className="font-bold text-xl">{app.aiRecommendationTitle}</span>
            </div>
            <p className="text-sm text-sage-bg/70 leading-relaxed">
              "{app.aiRecommendationNotes}"
            </p>
          </div>
          <div className="mt-6 text-xs text-sage-bg/50">
            Confidence: {app.confidenceLevel}% • Default Prob: {app.defaultProbability}%
          </div>
        </div>
      </section>

      {/* Risk Snapshot */}
      <section>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <ShieldCheck size={20} className="text-moss-accent" />
          Risk Snapshot
        </h2>
        {app.riskIndicators && app.riskIndicators.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {app.riskIndicators.map((risk: any, i: number) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="card-sage"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm font-bold uppercase tracking-tight text-olive-detail">{risk.label}</span>
                  <span className={cn(
                    "text-2xl font-bold",
                    risk.score > 80 ? "text-forest-text" : "text-moss-accent"
                  )}>{risk.score}%</span>
                </div>
                <div className="w-full bg-forest-text/5 h-1.5 rounded-full mb-4 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${risk.score}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-forest-text h-full rounded-full"
                  />
                </div>
                <p className="text-xs text-olive-detail leading-relaxed">{risk.explanation}</p>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="card-sage py-8 text-center text-olive-detail text-sm">
            No risk indicators generated. Start AI Analysis from Intake.
          </div>
        )}
      </section>

      {/* AI Insights */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BrainCircuit size={20} className="text-moss-accent" />
            AI Discovered Insights
          </h2>
          {app.insights && app.insights.length > 0 ? (
            <div className="space-y-4">
              {app.insights.map((insight: any, i: number) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="card-sage flex gap-4"
                >
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                    insight.priority === 'critical' ? "bg-orange-800/10 text-orange-800" :
                    insight.priority === 'important' ? "bg-moss-accent/20 text-forest-text" :
                    "bg-olive-detail/10 text-olive-detail"
                  )}>
                    {insight.priority === 'critical' ? <AlertCircle size={20} /> :
                     insight.priority === 'important' ? <Info size={20} /> :
                     <CheckCircle2 size={20} />}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">{insight.category} Insight</h4>
                    <p className="text-sm text-olive-detail leading-relaxed">{insight.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="card-sage py-8 text-center text-olive-detail text-sm">
              No insights generated yet.
            </div>
          )}
        </div>

        <div className="card-sage flex flex-col justify-center items-center text-center p-12">
          <div className="w-24 h-24 bg-moss-accent/10 rounded-full flex items-center justify-center mb-6">
            <Activity className="text-moss-accent w-12 h-12" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Deep Analysis Required?</h3>
          <p className="text-olive-detail mb-8 max-w-sm">
            Explore stability radar, cash flow velocity and stress simulation variables.
          </p>
          <div className="flex gap-4">
            <span className="text-xs font-bold text-olive-detail bg-forest-text/5 px-3 py-1.5 rounded-lg">
              Files: {app.uploadedFiles?.length || 0} Ingested
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
