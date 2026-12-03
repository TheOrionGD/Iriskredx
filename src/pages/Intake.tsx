import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  Loader2, 
  AlertCircle, 
  ArrowRight, 
  X, 
  BrainCircuit,
  Zap
} from 'lucide-react';
import { AnalysisStage, cn } from '../types';
import { createApplication, startApplicationAnalysis, fetchReferenceData } from '../lib/axion';

const stages: AnalysisStage[] = [
  { id: 'ingest', label: 'Data Ingestion', status: 'completed', description: 'Collecting documents from secure storage.' },
  { id: 'parse', label: 'Document Parsing', status: 'processing', description: 'Extracting line items from GST and bank statements.' },
  { id: 'correlate', label: 'Cross-Source Correlation', status: 'pending', description: 'Matching tax filings with transaction records.' },
  { id: 'risk', label: 'Risk Modeling', status: 'pending', description: 'Running 10 AI modules for credit scoring.' },
  { id: 'decision', label: 'Decision Generation', status: 'pending', description: 'Preparing final credit recommendation.' }
];

interface IntakeProps {
  onComplete: (id: string) => void;
}

export const Intake: React.FC<IntakeProps> = ({ onComplete }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string; type: string }[]>([]);
  const [currentStage, setCurrentStage] = useState(0);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Form Inputs
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('Industrial Goods');
  const [location, setLocation] = useState('');
  const [amount, setAmount] = useState('1000000');
  const [formError, setFormError] = useState('');
  
  // Dynamic Industries
  const [industryOptions, setIndustryOptions] = useState<string[]>([]);

  useEffect(() => {
    const loadIndustries = async () => {
      try {
        const res = await fetchReferenceData('industries');
        if (res.success && res.data) {
          setIndustryOptions(res.data);
          if (res.data.length > 0) {
            setIndustry(res.data[0]);
          }
        }
      } catch (err) {
        console.error('Failed to load industries', err);
      }
    };
    loadIndustries();
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsUploading(true);
      const selected = Array.from(e.target.files).map(file => {
        const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
        const sizeStr = Number(sizeMB) > 0.1 ? `${sizeMB} MB` : `${(file.size / 1024).toFixed(0)} KB`;
        let detectedType = 'Report';
        if (file.name.toLowerCase().includes('gst')) detectedType = 'GST';
        else if (file.name.toLowerCase().includes('bank') || file.name.toLowerCase().includes('statement')) detectedType = 'Bank';
        return {
          name: file.name,
          size: sizeStr,
          type: detectedType
        };
      });
      setTimeout(() => {
        setIsUploading(false);
        setFiles(prev => [...prev, ...selected]);
      }, 1000);
    }
  };

  const startAnalysis = async () => {
    if (!companyName.trim()) {
      setFormError('Please enter a company name.');
      return;
    }
    if (!location.trim()) {
      setFormError('Please enter a location.');
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setFormError('Please enter a valid loan amount.');
      return;
    }
    setFormError('');
    setIsAnalyzing(true);

    try {
      // 1. Create Application
      const createResponse = await createApplication({
        companyName,
        industry,
        location,
        amount: Number(amount)
      });

      if (!createResponse.success || !createResponse.data) {
        throw new Error(createResponse.error || 'Failed to create application.');
      }

      const newAppId = createResponse.data.id;

      // 2. Start Analysis in background
      const analysisPromise = startApplicationAnalysis(newAppId, files);

      // 3. Keep stepper going up to step 4 (Risk Modeling)
      // Then hold until the API request finishes.
      let progressStage = 0;
      const interval = setInterval(() => {
        if (progressStage < 3) {
          progressStage += 1;
          setCurrentStage(progressStage);
        }
      }, 1500);

      const analysisResponse = await analysisPromise;
      clearInterval(interval);

      if (!analysisResponse.success) {
        throw new Error(analysisResponse.error || 'Analysis failed.');
      }

      // Finish remaining stages
      setCurrentStage(4);
      setTimeout(() => {
        setCurrentStage(5);
        setTimeout(() => {
          onComplete(newAppId);
        }, 800);
      }, 1000);

    } catch (err: any) {
      console.error(err);
      setFormError(err.message || 'An error occurred during analysis.');
      setIsAnalyzing(false);
      setCurrentStage(0);
    }
  };

  useEffect(() => {
    // Clear files if form fields change to keep consistent
    setFormError('');
  }, [companyName, location, amount]);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-4">New Credit Application</h1>
        <p className="text-olive-detail">Fill out company details and upload files to trigger the credit analysis.</p>
      </div>

      {!isAnalyzing ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Company Details Form */}
          <div className="card-sage space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-olive-detail">Company Metadata</h3>
            
            {formError && (
              <div className="bg-orange-800/10 border border-orange-800/30 rounded-xl p-4 flex items-center gap-3 text-orange-800 text-sm">
                <AlertCircle size={18} />
                <span>{formError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-olive-detail uppercase">Company Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. SpaceX Inc."
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="bg-white/40 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-olive-detail uppercase">Industry Segment</label>
                <select 
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="bg-white/40 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none text-forest-text"
                >
                  {industryOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                  {industryOptions.length === 0 && <option value="Industrial Goods">Industrial Goods</option>}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-olive-detail uppercase">Location</label>
                <input 
                  type="text" 
                  placeholder="e.g. California, USA"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="bg-white/40 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-olive-detail uppercase">Requested Credit Limit ($)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 2500000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-white/40 border border-forest-text/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-moss-accent/20 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Upload Area */}
          <div 
            onClick={handleUploadClick}
            className={cn(
              "border-2 border-dashed border-forest-text/20 rounded-3xl p-12 text-center cursor-pointer transition-all hover:border-moss-accent/50 hover:bg-forest-text/5",
              isUploading && "pointer-events-none opacity-50"
            )}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              multiple 
              onChange={handleFileChange} 
              className="hidden" 
            />
            {isUploading ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="animate-spin text-moss-accent" size={48} />
                <p className="font-bold">Uploading documents...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-forest-text/5 rounded-full flex items-center justify-center mb-2">
                  <Upload className="text-forest-text" size={32} />
                </div>
                <div>
                  <p className="text-lg font-bold mb-1">Drag and drop files here</p>
                  <p className="text-sm text-olive-detail">Support for PDF, XLSX, and CSV (Max 20MB per file)</p>
                </div>
                <button className="btn-secondary mt-4">Select Files</button>
              </div>
            )}
          </div>

          {/* File List */}
          <AnimatePresence>
            {files.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-3"
              >
                <h3 className="text-sm font-bold uppercase tracking-widest text-olive-detail mb-4">Uploaded Documents</h3>
                {files.map((file, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="card-sage flex items-center gap-4 py-4"
                  >
                    <div className="w-10 h-10 bg-forest-text/5 rounded-lg flex items-center justify-center text-forest-text">
                      <FileText size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">{file.name}</p>
                      <p className="text-xs text-olive-detail">{file.size} • {file.type}</p>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setFiles(prev => prev.filter((_, idx) => idx !== i));
                      }}
                      className="p-2 hover:bg-forest-text/5 rounded-lg text-olive-detail"
                    >
                      <X size={18} />
                    </button>
                  </motion.div>
                ))}

                <div className="pt-8 flex justify-end">
                  <button 
                    onClick={startAnalysis}
                    className="btn-primary flex items-center gap-3 px-8 py-4"
                  >
                    Start AI Analysis
                    <ArrowRight size={20} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card-sage p-12 space-y-12"
        >
          <div className="flex flex-col items-center text-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-forest-text rounded-3xl flex items-center justify-center animate-pulse">
                <BrainCircuit className="text-sage-bg w-12 h-12" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-moss-accent rounded-full flex items-center justify-center border-4 border-sage-bg text-sage-bg">
                <Zap size={16} />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Analyzing {companyName}</h2>
              <p className="text-olive-detail">Iriskredx AI is processing {files.length} documents across 10 modules.</p>
            </div>
          </div>

          {/* Analysis Pipeline */}
          <div className="max-w-md mx-auto space-y-6">
            {stages.map((stage, i) => {
              const status = i < currentStage ? 'completed' : i === currentStage ? 'processing' : 'pending';
              return (
                <div key={stage.id} className="flex gap-4 items-start">
                  <div className="flex flex-col items-center shrink-0">
                    <div className={cn(
                       "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500",
                       status === 'completed' ? "bg-forest-text text-sage-bg" :
                       status === 'processing' ? "bg-moss-accent text-sage-bg animate-pulse" :
                       "bg-forest-text/10 text-olive-detail"
                    )}>
                      {status === 'completed' ? <CheckCircle2 size={16} /> :
                       status === 'processing' ? <Loader2 size={16} className="animate-spin" /> :
                       <div className="w-2 h-2 rounded-full bg-current" />}
                    </div>
                    {i < stages.length - 1 && (
                      <div className={cn(
                        "w-0.5 h-12 my-1 transition-all duration-500",
                        status === 'completed' ? "bg-forest-text" : "bg-forest-text/10"
                      )} />
                    )}
                  </div>
                  <div className="pt-1">
                    <h4 className={cn(
                      "text-sm font-bold transition-colors duration-500",
                      status === 'pending' ? "text-olive-detail" : "text-forest-text"
                    )}>{stage.label}</h4>
                    <p className="text-xs text-olive-detail mt-1">{stage.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
};
