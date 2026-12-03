import React from 'react';
import Footer from "./Footer";
import { DemoForm } from "../components/shared/DemoForm";
import { motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
  Network,
  Zap,
  BarChart3,
  Cpu,
  Database,
  LineChart,
  Activity,
  Users,
  Globe,
  CheckCircle2,
  ChevronRight,
  Lock,
  Search,
  FileText,
  BrainCircuit,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  GitBranch,
  Layers,
  ShieldAlert,
  Clock,
  CheckCircle
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const modules = [
  {
    title: "Digital Twin Stress Tester",
    desc: "Simulates 10,000+ economic scenarios to stress-test business resilience and solvency under extreme market conditions.",
    icon: Activity
  },
  {
    title: "GST Time Series Oracle",
    desc: "Advanced forecasting of future revenue trends and tax compliance from historical filings using deep learning.",
    icon: LineChart
  },
  {
    title: "Network Contagion Scoring",
    desc: "Maps systemic risks from supplier and buyer dependencies using graph intelligence and propagation models.",
    icon: Network
  },
  {
    title: "UPI Cash Velocity Engine",
    desc: "Real-time analysis of transaction speed and liquidity patterns across digital payment channels.",
    icon: Zap
  },
  {
    title: "Management DNA Profiler",
    desc: "Proprietary evaluation of leadership integrity, track record, and decision-making patterns using behavioral AI.",
    icon: Users
  },
  {
    title: "Economic Sentiment Analyzer",
    desc: "Natural language processing of news, reports, and sector signals for macro-risk detection and early warning.",
    icon: Globe
  }
];

const capabilities = [
  {
    icon: ShieldCheck,
    title: "Financial Data Intelligence",
    desc: "Automated anomaly detection and deep-dive analysis of financial statements and regulatory filings."
  },
  {
    icon: Network,
    title: "Business Network Risk",
    desc: "Comprehensive mapping of supply chain and counterparty risks to prevent contagion effects."
  },
  {
    icon: Zap,
    title: "Cash Flow Monitoring",
    desc: "Continuous surveillance of operational cash flows and liquidity buffers for early warning signals."
  },
  {
    icon: BarChart3,
    title: "Market Sentiment Analysis",
    desc: "Real-time tracking of sector-wide trends and external economic factors impacting creditworthiness."
  }
];

const businessImpacts = [
  { title: "Faster Credit Decisions", desc: "Reduce turnaround time from weeks to minutes with automated intelligence." },
  { title: "Reduced Risk Exposure", desc: "Identify hidden vulnerabilities before they manifest as defaults." },
  { title: "Automated Monitoring", desc: "Continuous portfolio surveillance with real-time risk alerts." },
  { title: "Data-Driven Lending", desc: "Objective, evidence-based decisioning backed by multi-dimensional AI." }
];

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-sage-bg text-forest-text font-sans selection:bg-moss-accent/30">
      {/* 1. Hero Section */}
      <section className="relative pt-16 pb-24 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 min-h-screen">
        <div className="w-full lg:w-[50%] flex-shrink-0 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-text/5 text-moss-accent font-bold text-xs uppercase tracking-[0.2em] mb-8">
              <Cpu size={14} />
              <span>Enterprise Credit Intelligence</span>
            </div>
            <h1 className="text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 leading-[0.95]">
              Next-Gen <br />
              <span className="text-moss-accent italic font-serif">Decision Intelligence</span>
            </h1>
            <p className="text-xl lg:text-2xl text-olive-detail max-w-xl mb-10 leading-relaxed font-light">
              Iriskredx transforms corporate lending with institutional-grade AI. Automate complex risk analysis, detect systemic signals, and drive faster, data-backed credit decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <button
                onClick={onStart}
                className="btn-primary text-lg lg:text-xl px-8 lg:px-10 py-5 flex items-center justify-center gap-3 group shadow-xl shadow-forest-text/20"
              >
                Start Credit Analysis
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary text-lg lg:text-xl px-8 lg:px-10 py-5 flex items-center justify-center gap-3">
                Explore Platform
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Demo Video */}
        <div className="w-full lg:w-1/2 flex-shrink-0 relative group">
          <div className="relative aspect-video bg-forest-text/5 rounded-[40px] overflow-hidden shadow-2xl border border-forest-text/5 group-hover:shadow-forest-text/10 transition-all duration-300">
            <video
              src="/demo-video.mp4"
              className="w-full h-full object-cover"
              controls
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          {/* Decorative elements around video */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-moss-accent/5 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-forest-text/5 rounded-full blur-3xl -z-10" />
        </div>


        {/* Subtle Background Element */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-2/3 bg-gradient-to-l from-moss-accent/5 to-transparent pointer-events-none blur-3xl rounded-full" />
      </section>

      {/* ==================== STORYTELLING NARRATIVE SCROLL-DOWN ==================== */}

      {/* CHAPTER 01: THE CRISIS */}
      <section id="chapter-01" className="py-32 border-y border-forest-text/10 bg-white/50 backdrop-blur-md relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-800/10 text-orange-800 text-xs font-mono font-bold tracking-widest uppercase">
              <AlertTriangle size={14} />
              <span>Chapter 01 // The Underwriting Crisis</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-forest-text">
              Why 32% of Commercial Defaults Go Undetected by Spreadsheets
            </h2>
            <p className="text-olive-detail text-lg lg:text-xl leading-relaxed">
              For decades, credit risk committees have relied on historical balance sheets, static bureau scores, and manual PDF scraping. By the time a corporate borrower submits audited annual reports, circular trading and cash drain have already occurred.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* The Old Way */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-red-950/5 border border-red-900/15 rounded-3xl p-8 lg:p-10 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-800 bg-red-900/10 px-3 py-1 rounded-full">The Legacy Spreadsheet Way</span>
                  <Clock size={20} className="text-red-800 opacity-60" />
                </div>
                <h3 className="text-2xl font-bold text-forest-text">Manual, Fragmented & Backward-Looking</h3>
                <p className="text-olive-detail/90 text-sm leading-relaxed">
                  Credit analysts spend 3 to 4 weeks stitching together 12 months of PDF bank statements and Excel balance sheets. Hidden liabilities and related-party circular transactions remain virtually invisible.
                </p>
              </div>

              <ul className="space-y-3.5 border-t border-red-900/10 pt-6">
                {[
                  "3 to 4 weeks average turnaround per corporate proposal",
                  "Static yearly audits blind to intra-month liquidity shocks",
                  "No automated cross-verification against GSTN return mismatches",
                  "Subjective Excel scoring with high human error variance"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs font-medium text-olive-detail">
                    <div className="w-5 h-5 rounded-full bg-red-900/10 text-red-800 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">✕</div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* The Iriskredx Way */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-forest-text text-sage-bg border border-moss-accent/20 rounded-3xl p-8 lg:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden"
            >
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-moss-accent bg-moss-accent/15 px-3 py-1 rounded-full">The Iriskredx AI Way</span>
                  <Sparkles size={20} className="text-moss-accent" />
                </div>
                <h3 className="text-2xl font-bold text-sage-bg">Real-Time, Multi-Dimensional & Explainable</h3>
                <p className="text-sage-bg/80 text-sm leading-relaxed">
                  Our neural engine connects directly to Account Aggregators, GST portals, and core banking feeds. In under 1.2 seconds, it synthesizes thousands of cash flows into transparent SHAP risk memos.
                </p>
              </div>

              <ul className="space-y-3.5 border-t border-sage-bg/10 pt-6 relative z-10">
                {[
                  "< 1.2 seconds real-time evaluation of multi-crore proposals",
                  "99.4% accuracy in detecting circular trading & turnover inflation",
                  "Automated GSTR-1 vs GSTR-3B vs bank credit reconciliation",
                  "Explainable AI feature weights for every single score contribution"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs font-medium text-sage-bg/90">
                    <div className="w-5 h-5 rounded-full bg-moss-accent text-forest-text flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">✓</div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-moss-accent/15 rounded-full blur-3xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CHAPTER 02: THE BREAKTHROUGH */}
      <section id="chapter-02" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-moss-accent/15 text-moss-accent text-xs font-mono font-bold tracking-widest uppercase">
            <Layers size={14} />
            <span>Chapter 02 // The Breakthrough</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-forest-text">
            Synthesizing 50+ Institutional Feeds in Real-Time
          </h2>
          <p className="text-olive-detail text-lg lg:text-xl leading-relaxed">
            Iriskredx is not just a reporting dashboard; it is an autonomous data ingestion pipeline. We connect directly to institutional registries and live banking rails to construct an explainable digital twin of every borrower.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Database,
              title: "Account Aggregator Feeds",
              badge: "Live Banking",
              desc: "Consolidates multi-bank current and cash credit account statements with automated anomaly detection on daily closing balances."
            },
            {
              icon: FileText,
              title: "GST & Revenue Cross-Match",
              badge: "Tax Verification",
              desc: "Reconciles GSTR-1, GSTR-2A, and GSTR-3B filings against actual bank credit inflows to flag inflated turnover."
            },
            {
              icon: Search,
              title: "MCA-21 & Statutory Sweeps",
              badge: "Registry Audit",
              desc: "Performs real-time sweeps across e-Courts, NCLT insolvency notices, EPF defaults, and director cross-holdings."
            },
            {
              icon: TrendingUp,
              title: "Macro & Sectoral Matrix",
              badge: "Stress Testing",
              desc: "Adjusts probability of default (PD) using live repo rates, commodity price volatility, and sector-specific headwinds."
            }
          ].map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 border border-forest-text/10 rounded-3xl p-7 flex flex-col justify-between hover:shadow-xl hover:border-moss-accent/40 transition-all space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-forest-text/5 text-forest-text flex items-center justify-center group-hover:bg-forest-text group-hover:text-moss-accent transition-colors">
                    <pillar.icon size={22} />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-olive-detail bg-sage-bg px-2.5 py-1 rounded-md border border-forest-text/5">{pillar.badge}</span>
                </div>
                <h3 className="text-lg font-bold text-forest-text leading-snug">{pillar.title}</h3>
                <p className="text-xs text-olive-detail leading-relaxed">{pillar.desc}</p>
              </div>
              <div className="pt-4 border-t border-forest-text/5 flex items-center gap-1.5 text-[11px] font-bold text-moss-accent">
                <span>Direct API Shard</span>
                <ChevronRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CHAPTER 03: THE 10-ENGINE CORE */}
      <section id="chapter-03" className="py-32 bg-forest-text text-sage-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center max-w-3xl mx-auto mb-20 space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-moss-accent/20 text-moss-accent text-xs font-mono font-bold tracking-widest uppercase">
              <BrainCircuit size={14} />
              <span>Chapter 03 // The 10-Engine Core</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-sage-bg">
              An Orchestra of Specialized Quantitative ML Models
            </h2>
            <p className="text-sage-bg/70 text-lg lg:text-xl leading-relaxed">
              Instead of relying on a opaque single score, Iriskredx executes ten specialized neural and statistical engines in parallel. Every risk decision generates transparent SHAP feature weight attributions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Cash Flow & Liquidity Engine",
                metric: "99.4% Accuracy",
                desc: "Evaluates working capital turnover, cash conversion cycles, and seasonal working capital gaps across multi-year statements."
              },
              {
                title: "Circular Trading & Fraud Radar",
                metric: "Graph Neural Net",
                desc: "Maps multi-tier transaction networks to uncover artificial turnover loops and undeclared related-party funnels."
              },
              {
                title: "Tax & Statutory Compliance Check",
                metric: "Real-Time API",
                desc: "Verifies GSTR-2A vs 3B input tax credit claims and confirms zero statutory dues across EPF and customs databases."
              },
              {
                title: "Collateral & LTV Valuation Matrix",
                metric: "Dynamic Haircut",
                desc: "Calculates real-time liquidation value of pledged property, machinery, and inventory against market volatility."
              },
              {
                title: "Management & Promoters Audit",
                metric: "Network Analysis",
                desc: "Scans promoter track records, cross-directorships in defaulted companies, and CIBIL corporate credit ratings."
              },
              {
                title: "Risk-Adjusted Pricing Calculator",
                metric: "SHAP Explainable",
                desc: "Computes optimal interest rate spreads and RAROC (Risk-Adjusted Return on Capital) based on exact PD/LGD models."
              }
            ].map((engine, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.08 }}
                className="bg-sage-bg/5 border border-sage-bg/15 rounded-3xl p-8 hover:bg-sage-bg/10 hover:border-moss-accent transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-moss-accent font-bold tracking-wider uppercase">Engine #{idx + 1}</span>
                    <span className="px-3 py-1 bg-moss-accent/20 text-moss-accent text-[11px] font-mono font-bold rounded-full">{engine.metric}</span>
                  </div>
                  <h3 className="text-xl font-bold text-sage-bg tracking-tight">{engine.title}</h3>
                  <p className="text-sage-bg/70 text-xs leading-relaxed">{engine.desc}</p>
                </div>
                <div className="pt-4 border-t border-sage-bg/10 flex items-center justify-between text-xs font-mono text-sage-bg/50">
                  <span>SHAP_XAI_READY</span>
                  <CheckCircle size={14} className="text-moss-accent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-moss-accent/5 to-transparent pointer-events-none blur-3xl" />
      </section>

      {/* CHAPTER 04: THE AUTONOMOUS PIPELINE */}
      <section id="chapter-04" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-moss-accent/15 text-moss-accent text-xs font-mono font-bold tracking-widest uppercase">
            <GitBranch size={14} />
            <span>Chapter 04 // The Autonomous Pipeline</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-forest-text">
            Watch Raw Data Transform into Audit-Ready Memos
          </h2>
          <p className="text-olive-detail text-lg lg:text-xl leading-relaxed">
            How does a 500-page corporate loan proposal turn into a definitive credit decision in under 1.2 seconds? Scroll down through the 4 deterministic stages of our institutional pipeline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {[
            {
              step: "01",
              title: "Secure Ingestion",
              desc: "Automated retrieval of bank statements, GST filings, and MCA records via encrypted Account Aggregator APIs."
            },
            {
              step: "02",
              title: "Parallel AI Analysis",
              desc: "Simultaneous execution across all 10 neural risk engines to detect non-linear cash flow anomalies."
            },
            {
              step: "03",
              title: "SHAP Attribution",
              desc: "Exact calculation of positive and negative feature weights with complete explainable transparency."
            },
            {
              step: "04",
              title: "Audit Decisioning",
              desc: "Generation of cryptographic, tamper-proof underwriting memos compliant with RBI digital lending guidelines."
            }
          ].map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.12 }}
              className="bg-white/80 border border-forest-text/10 rounded-3xl p-8 flex flex-col justify-between space-y-6 relative group shadow-lg"
            >
              <div className="space-y-4">
                <div className="text-5xl font-extrabold font-mono text-moss-accent/30 group-hover:text-moss-accent transition-colors">
                  {stage.step}
                </div>
                <h3 className="text-xl font-bold text-forest-text">{stage.title}</h3>
                <p className="text-xs text-olive-detail leading-relaxed">{stage.desc}</p>
              </div>
              <div className="pt-4 border-t border-forest-text/5 flex items-center justify-between text-[11px] font-mono text-forest-text font-bold">
                <span>STAGE_{stage.step}_VERIFIED</span>
                <CheckCircle2 size={16} className="text-moss-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CHAPTER 05: INSTITUTIONAL SECURITY & ISOLATION */}
      <section id="chapter-05" className="py-32 bg-white/50 border-y border-forest-text/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-text/5 text-forest-text text-xs font-mono font-bold tracking-widest uppercase">
                <ShieldCheck size={14} className="text-moss-accent" />
                <span>Chapter 05 // Enterprise Security</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-forest-text">
                Zero Data Leakage Across Customer Bank Partitions
              </h2>
              <p className="text-olive-detail text-lg leading-relaxed">
                Built specifically for Tier-1 Banks, NBFCs, and Global Fintechs. Every customer institution is provisioned with an isolated multi-tenant partition. Borrower financial records are never mixed, never shared, and never monetized across tenants.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  { icon: Lock, title: "AES-256 Encryption", desc: "Data encrypted at rest and in transit across all shards." },
                  { icon: ShieldAlert, title: "Multi-Tenant Isolation", desc: "Strict tenant-ID query enforcement at database level." },
                  { icon: CheckCircle2, title: "SOC2 Type II Ready", desc: "Continuous security monitoring & penetration audit controls." },
                  { icon: Activity, title: "Zero Monetization", desc: "Your borrower data remains exclusively yours under contract." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded-xl bg-forest-text text-moss-accent flex items-center justify-center flex-shrink-0 font-bold mt-0.5">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-forest-text">{item.title}</h4>
                      <p className="text-xs text-olive-detail mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="bg-forest-text rounded-[40px] p-10 lg:p-14 text-sage-bg relative overflow-hidden shadow-2xl space-y-8"
            >
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between border-b border-sage-bg/15 pb-6">
                  <div>
                    <span className="text-xs font-mono text-moss-accent font-bold uppercase tracking-widest block">System SLA Snapshot</span>
                    <h3 className="text-3xl font-extrabold mt-1">98.4% Decision Accuracy</h3>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-xs text-sage-bg/60 block">UPTIME</span>
                    <span className="text-lg font-bold text-moss-accent">99.99%</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2 text-sage-bg/80">
                      <span>MODEL_CONFIDENCE_INDEX</span>
                      <span className="text-moss-accent">OPTIMAL</span>
                    </div>
                    <div className="h-2.5 w-full bg-sage-bg/10 rounded-full overflow-hidden">
                      <div className="h-full bg-moss-accent w-[98.4%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-2 text-sage-bg/80">
                      <span>TENANT_PARTITION_ISOLATION</span>
                      <span className="text-moss-accent">100% SECURE</span>
                    </div>
                    <div className="h-2.5 w-full bg-sage-bg/10 rounded-full overflow-hidden">
                      <div className="h-full bg-moss-accent w-full" />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-sage-bg/15 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-sage-bg/60">
                  <span>CRYPTOGRAPHIC_AUDIT_LINEAGE</span>
                  <span className="px-3 py-1 rounded bg-moss-accent/20 text-moss-accent font-bold">RBI LENDING COMPLIANT</span>
                </div>
              </div>
              <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-moss-accent/20 rounded-full blur-3xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CHAPTER 06: REQUEST YOUR ENTERPRISE PARTITION */}
      <section id="chapter-06" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white/80 border border-forest-text/10 rounded-[48px] p-8 lg:p-16 shadow-2xl"
        >
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-moss-accent/15 text-moss-accent text-xs font-mono font-bold tracking-widest uppercase">
              <Sparkles size={14} />
              <span>Chapter 06 // The Next Era of Credit</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-forest-text">
              Ready to Transform Your Institutional Underwriting?
            </h2>
            <p className="text-olive-detail text-lg lg:text-xl leading-relaxed">
              Join top financial institutions using Iriskredx to drive faster, safer, and more profitable commercial lending.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-left">
              <h3 className="text-2xl lg:text-3xl font-extrabold text-forest-text tracking-tight">Need a Dedicated Tenant Partition?</h3>
              <p className="text-olive-detail leading-relaxed">
                Request an isolated multi-tenant service environment tailored to your institution. Our quantitative engineering team will provision dedicated database shards and configure our 10 AI risk engines to match your exact credit policy thresholds.
              </p>
              
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm font-bold text-forest-text">
                  <CheckCircle size={18} className="text-moss-accent" />
                  <span>Custom risk parameter weighting & SHAP thresholds</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-forest-text">
                  <CheckCircle size={18} className="text-moss-accent" />
                  <span>Direct Account Aggregator & Core Banking API integration</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-forest-text">
                  <CheckCircle size={18} className="text-moss-accent" />
                  <span>Dedicated quantitative modeling and onboarding support</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={onStart}
                  className="bg-forest-text text-sage-bg px-8 py-4 rounded-2xl text-base font-bold shadow-xl hover:bg-forest-text/90 transition-all flex items-center gap-3 group"
                >
                  <span>Access Platform Instantly</span>
                  <ArrowRight size={18} className="text-moss-accent group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="w-full">
              <DemoForm />
            </div>
          </div>
        </motion.div>
      </section>

      {/* 9. Professional Footer */}
      <Footer />
    </div>
  );
};
