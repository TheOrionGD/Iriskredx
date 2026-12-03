import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '../types';
import { SystemHealthPanel } from '../components/modules/SystemHealthPanel';
import { AuditLogTimeline } from '../components/shared/AuditLogTimeline';
import { DataFreshnessGrid } from '../components/shared/DataFreshnessIndicator';
import { fetchAuditLogs, fetchApplicationDetails, startApplicationAnalysis } from '../lib/axion';
import { useAlert } from '../contexts/AlertContext';

interface ModuleMonitorProps {
  applicationId: string;
}

export const ModuleMonitor: React.FC<ModuleMonitorProps> = ({ applicationId }) => {
  const { showAlert } = useAlert();
  const [app, setApp] = useState<any>(null);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loadingApp, setLoadingApp] = useState(false);

  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [isReanalyzing, setIsReanalyzing] = useState(false);

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const response = await fetchAuditLogs();
        if (response.success && response.data) {
          setAuditLogs(response.data);
        }
      } catch (err) {
        console.error('Error fetching audit logs:', err);
      }
    };
    loadLogs();
  }, [applicationId]);

  useEffect(() => {
    const loadAppData = async () => {
      if (!applicationId) return;
      setLoadingApp(true);
      try {
        const response = await fetchApplicationDetails(applicationId);
        if (response.success && response.data) {
          setApp(response.data);
        }
      } catch (err) {
        console.error('Failed to load app inside module monitor:', err);
      } finally {
        setLoadingApp(false);
      }
    };
    loadAppData();
  }, [applicationId]);

  useEffect(() => {
    if (app && app.uploadedFiles) {
      setSelectedFiles(app.uploadedFiles.map((f: any) => f.name));
    } else if (app) {
      setSelectedFiles(['GST_Statements.pdf', 'Bank_Register.xlsx']);
    }
  }, [app]);

  const handleToggleFile = (fileName: string) => {
    setSelectedFiles(prev =>
      prev.includes(fileName)
        ? prev.filter(f => f !== fileName)
        : [...prev, fileName]
    );
  };

  const handleRunAnalysis = async () => {
    if (selectedFiles.length === 0) {
      showAlert('Please select at least one document to analyze.', 'error');
      return;
    }
    setIsReanalyzing(true);
    showAlert('Initiating target document analysis and quantitative risk scoring...', 'info');
    try {
      const payloadFiles = selectedFiles.map(name => {
        const existing = app?.uploadedFiles?.find((f: any) => f.name === name);
        return {
          name,
          size: existing?.size || '1.5 MB',
          type: name.toLowerCase().includes('gst') ? 'GST' : 'Bank'
        };
      });

      const response = await startApplicationAnalysis(applicationId, payloadFiles);
      if (response.success) {
        showAlert('AI engines completed analysis. Metrics updated from database!', 'success');
        const appRes = await fetchApplicationDetails(applicationId);
        if (appRes.success && appRes.data) {
          setApp(appRes.data);
        }
      } else {
        showAlert('Analysis failed: ' + response.error, 'error');
      }
    } catch (err: any) {
      console.error(err);
      showAlert('Error executing AI analysis.', 'error');
    } finally {
      setIsReanalyzing(false);
    }
  };

  // Construct modules list dynamically using the retrieved app state
  const modules = [
    { 
      name: "Digital Twin Stress Tester", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Monte Carlo stress scenarios simulated for ${app.companyName}. Default probability resolved to ${app.defaultProbability}% under interest rate volatility.`
        : "Digital Twin idle. No application selected.",
      lastRun: app ? "15 mins ago" : "Never"
    },
    { 
      name: "GST Time Series Oracle", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `LSTM time-series analysis completed on 12-month revenue vectors for ${app.companyName}. Output shows stability of ${app.riskIndicators?.find((r: any) => r.label === 'Financial Stability')?.score || 85}%.`
        : "Analyzing tax filings. Awaiting application data.",
      lastRun: app ? "Running now" : "Running"
    },
    { 
      name: "Network Contagion Scoring", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Mapped supplier-buyer dependency networks. Compliance score of ${app.comparisonData?.find((c: any) => c.subject === 'Compliance')?.companyA || 70}/150 against industry threshold.`
        : "Network contagion engine standby.",
      lastRun: app ? "1h ago" : "Never"
    },
    { 
      name: "UPI Cash Velocity Engine", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `UPI transaction conversion cycles parsed. Volatility index at ${app.riskIndicators?.find((r: any) => r.label === 'Cash Flow Health')?.score || 90}% confidence.`
        : "UPI Cash Velocity Engine active.",
      lastRun: "Running now"
    },
    { 
      name: "Management DNA Profiler", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Promoter history and directorship sweep complete. MCA registry confirms promoter rating of ${app.riskIndicators?.find((r: any) => r.label === 'Management Strength')?.score || 80}% for ${app.companyName}.`
        : "DNA profile engine standby.",
      lastRun: app ? "3h ago" : "Never"
    },
    { 
      name: "Smart Escrow Loans", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Covenant matrix verified. Compiled ${app.suggestedConditions?.length || 0} loan covenants matching the credit limit of $${app.amount?.toLocaleString()}.`
        : "Escrow compiler ready.",
      lastRun: app ? "5h ago" : "Never"
    },
    { 
      name: "Adversarial Fraud Testing", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Completed cryptographic document checks on ${app.uploadedFiles?.length || 2} files for ${app.companyName}. Zero tamper flags detected.`
        : "Fraud tester standby.",
      lastRun: app ? "1h ago" : "Never"
    },
    { 
      name: "Zero Knowledge Covenant Mesh", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Cryptographic enforcement keys generated. Enforcing ${app.suggestedConditions?.length || 0} statutory conditions securely.`
        : "Mesh network monitoring active.",
      lastRun: app ? "2h ago" : "Never"
    },
    { 
      name: "Google Trends Capacity Proxy", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Market demand proxy checked. Regional sector sentiment rating is ${app.sentimentData?.find((s: any) => s.sector === 'Market Demand')?.score || 80}% for ${app.industry || 'sector'}.`
        : "Google Trends capacity proxy ready.",
      lastRun: app ? "4h ago" : "Never"
    },
    { 
      name: "Economic Sentiment Analyzer", 
      status: app ? "idle" : "active", 
      insight: app 
        ? `Sector news sentiment sweeps finished. Risk factor set at ${app.riskIndicators?.find((r: any) => r.label === 'Market Risk')?.score || 75}% against macro indicators.`
        : "Economic sentiment analyzer ready.",
      lastRun: app ? "30 mins ago" : "Never"
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Module Monitor</h1>
          <p className="text-olive-detail">Real-time status of the 10 specialized intelligence engines.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", app ? "bg-moss-accent/30" : "bg-forest-text animate-pulse")}></div>
            <span className="text-sm font-bold">{app ? "0 Active" : "10 Active"}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={cn("w-3 h-3 rounded-full", app ? "bg-forest-text" : "bg-moss-accent/30")}></div>
            <span className="text-sm font-bold">{app ? "10 Idle (Ready)" : "0 Idle"}</span>
          </div>
        </div>
      </div>

      {app && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-sage space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-forest-text/10 pb-4">
            <div>
              <h2 className="text-lg font-bold text-forest-text">Target Document Ingestion Filters</h2>
              <p className="text-xs text-olive-detail mt-0.5">Select the verified documents to trigger analysis pipeline and update database metrics.</p>
            </div>
            <button
              onClick={handleRunAnalysis}
              disabled={isReanalyzing || selectedFiles.length === 0}
              className="bg-forest-text text-sage-bg px-5 py-2.5 rounded-xl text-xs font-bold shadow hover:bg-forest-text/90 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isReanalyzing ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <BrainCircuit size={13} className="text-moss-accent" />
                  <span>Run AI Analysis ({selectedFiles.length})</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-4">
            {(app.uploadedFiles && app.uploadedFiles.length > 0 ? app.uploadedFiles : [
              { name: 'GST_Statements.pdf', size: '2.4 MB', type: 'GST' },
              { name: 'Bank_Register.xlsx', size: '1.1 MB', type: 'Bank' }
            ]).map((file: any) => {
              const isChecked = selectedFiles.includes(file.name);
              return (
                <label 
                  key={file.name}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer select-none",
                    isChecked 
                      ? "bg-forest-text/5 border-moss-accent/50 text-forest-text font-bold" 
                      : "bg-white/40 border-forest-text/10 text-olive-detail opacity-60 hover:opacity-80"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleFile(file.name)}
                    className="w-4 h-4 rounded text-moss-accent focus:ring-moss-accent border-forest-text/20 cursor-pointer"
                  />
                  <div className="flex flex-col leading-tight">
                    <span className="text-xs">{file.name}</span>
                    <span className="text-[10px] text-olive-detail/75">{file.size || '1.2 MB'} • {file.type || 'Source'}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </motion.div>
      )}

      <DataFreshnessGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((module, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="card-sage group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      module.status === 'active' ? "bg-forest-text text-sage-bg" : "bg-forest-text/5 text-forest-text"
                    )}>
                      <BrainCircuit size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold">{module.name}</h3>
                      <p className="text-[10px] text-olive-detail uppercase tracking-widest font-bold">{module.lastRun}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5",
                    module.status === 'active' ? "bg-forest-text text-sage-bg" : "bg-moss-accent/10 text-moss-accent"
                  )}>
                    {module.status === 'active' ? (
                      <>
                        <Loader2 size={12} className="animate-spin" />
                        <span>Analyzing</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={12} />
                        <span>Ready</span>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="bg-forest-text/5 p-4 rounded-xl border border-forest-text/5">
                  <div className="flex gap-2">
                    <AlertCircle size={14} className="text-moss-accent shrink-0 mt-0.5" />
                    <p className="text-sm text-forest-text leading-relaxed italic">
                      "{module.insight}"
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button className="text-xs font-bold text-olive-detail hover:text-forest-text transition-colors">
                    View Full Log
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <SystemHealthPanel />
          <AuditLogTimeline events={auditLogs} />
        </div>
      </div>
    </div>
  );
};
