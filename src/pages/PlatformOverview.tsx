import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  BrainCircuit, ShieldCheck, Database, FileCheck2, Lock, 
  Building2, Cpu, Rocket, Users, Mail, FileText, ArrowRight, CheckCircle2 
} from 'lucide-react';

export const PlatformOverview: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'platform' | 'company'>('platform');

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      if (['about-iriskredx', 'ai-research', 'technology-and-innovation', 'careers', 'contact', 'privacy-policy'].includes(id)) {
        setActiveTab('company');
      } else {
        setActiveTab('platform');
      }
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  }, [location.hash]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-sage-bg text-forest-text font-sans">
      {/* Hero Header */}
      <section className="relative py-20 lg:py-28 px-6 lg:px-12 overflow-hidden border-b border-forest-text/10 bg-gradient-to-b from-white/40 to-transparent">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-moss-accent/10 border border-moss-accent/30 text-xs font-bold text-moss-accent uppercase tracking-wider">
            <span>Public Documentation Portal</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Institutional Credit Intelligence, <br />
            <span className="text-olive-detail font-light">Transparent Architecture & Policies</span>
          </h1>
          <p className="text-lg lg:text-xl text-olive-detail max-w-3xl mx-auto leading-relaxed font-medium">
            Discover the technical specifications, risk decisioning engines, security boundaries, and corporate governance practices powering Iriskredx across financial institutions.
          </p>

          <div className="flex justify-center gap-4 pt-6">
            <button
              onClick={() => { setActiveTab('platform'); scrollToSection('platform-section'); }}
              className={`px-8 py-4 rounded-2xl font-bold text-sm transition-all shadow-xl flex items-center gap-2 ${activeTab === 'platform' ? 'bg-forest-text text-sage-bg shadow-forest-text/20' : 'bg-white text-forest-text border border-forest-text/10 hover:bg-forest-text/5'}`}
            >
              <Cpu size={18} />
              <span>Explore Platform Specifications</span>
            </button>
            <button
              onClick={() => { setActiveTab('company'); scrollToSection('company-section'); }}
              className={`px-8 py-4 rounded-2xl font-bold text-sm transition-all shadow-xl flex items-center gap-2 ${activeTab === 'company' ? 'bg-forest-text text-sage-bg shadow-forest-text/20' : 'bg-white text-forest-text border border-forest-text/10 hover:bg-forest-text/5'}`}
            >
              <Building2 size={18} />
              <span>Company Data & Privacy</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16 space-y-24">
        
        {/* ==================== PLATFORM MODULES SECTION ==================== */}
        <section id="platform-section" className="space-y-12">
          <div className="border-l-4 border-moss-accent pl-6 py-1">
            <h2 className="text-3xl font-extrabold tracking-tight">Platform Specifications</h2>
            <p className="text-olive-detail text-base mt-1">Deep dive into our core AI engines, connectors, and compliance mechanisms.</p>
          </div>

          <div className="grid grid-cols-1 gap-12">
            
            {/* 1. AI Risk Intelligence Engine */}
            <div id="ai-risk-intelligence-engine" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 lg:p-10 border border-forest-text/10 shadow-lg space-y-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-moss-accent/15 text-moss-accent rounded-2xl">
                    <BrainCircuit size={32} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-moss-accent block">Core AI Architecture</span>
                    <h3 className="text-2xl font-extrabold text-forest-text">AI Risk Intelligence Engine</h3>
                  </div>
                </div>
                <span className="px-3 py-1 bg-forest-text/5 text-forest-text text-xs font-bold rounded-full border border-forest-text/10">v4.2 Production Shard</span>
              </div>

              <p className="text-olive-detail leading-relaxed text-base">
                Our AI Risk Intelligence Engine evaluates corporate and commercial borrowers using multi-layered neural networks combined with statistical anomaly detection algorithms. Instead of relying solely on historical balance sheets, the engine synthesizes real-time bank statement cash flows, GST returns discrepancies, and macro-economic volatility indices to compute dynamic, explainable credit scores.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="bg-sage-bg/60 p-5 rounded-2xl border border-forest-text/5">
                  <div className="text-2xl font-extrabold text-forest-text">99.4%</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-olive-detail mt-1">Anomaly Detection Accuracy</div>
                  <p className="text-xs text-olive-detail/80 mt-2">Identifies circular trading, related-party transactions, and inflated turnover in raw financial data.</p>
                </div>
                <div className="bg-sage-bg/60 p-5 rounded-2xl border border-forest-text/5">
                  <div className="text-2xl font-extrabold text-forest-text">&lt; 1.2s</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-olive-detail mt-1">Scoring Latency</div>
                  <p className="text-xs text-olive-detail/80 mt-2">Real-time evaluation of multi-crore corporate credit proposals across thousands of data points.</p>
                </div>
                <div className="bg-sage-bg/60 p-5 rounded-2xl border border-forest-text/5">
                  <div className="text-2xl font-extrabold text-forest-text">SHAP / XAI</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-olive-detail mt-1">Explainable AI Matrix</div>
                  <p className="text-xs text-olive-detail/80 mt-2">Generates transparent feature weight contributions (`e.g., Working Capital Gap: -12 pts`) for every risk decision.</p>
                </div>
              </div>
            </div>

            {/* 2. Credit Decision Modules */}
            <div id="credit-decision-modules" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 lg:p-10 border border-forest-text/10 shadow-lg space-y-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-moss-accent/15 text-moss-accent rounded-2xl">
                    <ShieldCheck size={32} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-moss-accent block">Decisioning & Underwriting</span>
                    <h3 className="text-2xl font-extrabold text-forest-text">Credit Decision Modules</h3>
                  </div>
                </div>
                <span className="px-3 py-1 bg-forest-text/5 text-forest-text text-xs font-bold rounded-full border border-forest-text/10">Rule & Policy Builder</span>
              </div>

              <p className="text-olive-detail leading-relaxed text-base">
                The Credit Decision Modules allow bank credit committees and underwriters to configure automated eligibility matrices, collateral valuation limits, and risk-adjusted pricing tiers. By embedding institutional credit policies directly into the digital workflow, applications are routed seamlessly through approval chains with full Debt Service Coverage Ratio (DSCR) and Working Capital Gap projections.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="flex items-start gap-3 bg-sage-bg/40 p-4 rounded-xl border border-forest-text/5">
                  <CheckCircle2 className="text-moss-accent shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-bold text-sm text-forest-text">Automated Underwriting Memos (CAM PDF)</h4>
                    <p className="text-xs text-olive-detail mt-1">Instant generation of 15+ page detailed Credit Appraisal Memos formatted to bank committee standards.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-sage-bg/40 p-4 rounded-xl border border-forest-text/5">
                  <CheckCircle2 className="text-moss-accent shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-bold text-sm text-forest-text">Dynamic Risk-Adjusted Pricing Matrix</h4>
                    <p className="text-xs text-olive-detail mt-1">Automatically calculates base rate spreads (`MCLR / EBLR + Risk Premium`) according to borrower tier.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Financial Data Connectors */}
            <div id="financial-data-connectors" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 lg:p-10 border border-forest-text/10 shadow-lg space-y-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-moss-accent/15 text-moss-accent rounded-2xl">
                    <Database size={32} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-moss-accent block">Ecosystem Ingestion</span>
                    <h3 className="text-2xl font-extrabold text-forest-text">Financial Data Connectors</h3>
                  </div>
                </div>
                <span className="px-3 py-1 bg-forest-text/5 text-forest-text text-xs font-bold rounded-full border border-forest-text/10">60+ Institutional APIs</span>
              </div>

              <p className="text-olive-detail leading-relaxed text-base">
                Iriskredx integrates natively with India's Digital Public Infrastructure (DPI) and global financial APIs to ingest verification data with zero manual entry. Our connectors normalize unstructured PDFs, OCR scans, and direct API feeds into structured time-series data instantly.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 text-center font-bold text-sm">
                <div className="p-4 bg-sage-bg/60 rounded-xl border border-forest-text/10">
                  <div className="text-moss-accent mb-1">GSTN Gateway</div>
                  <div className="text-xs text-olive-detail font-normal">GSTR-1, 2A/2B & 3B Sync</div>
                </div>
                <div className="p-4 bg-sage-bg/60 rounded-xl border border-forest-text/10">
                  <div className="text-moss-accent mb-1">Account Aggregator</div>
                  <div className="text-xs text-olive-detail font-normal">Sahamati AA Framework</div>
                </div>
                <div className="p-4 bg-sage-bg/60 rounded-xl border border-forest-text/10">
                  <div className="text-moss-accent mb-1">MCA 21 Portal</div>
                  <div className="text-xs text-olive-detail font-normal">Corporate Filings & Charges</div>
                </div>
                <div className="p-4 bg-sage-bg/60 rounded-xl border border-forest-text/10">
                  <div className="text-moss-accent mb-1">Credit Bureaus</div>
                  <div className="text-xs text-olive-detail font-normal">CIBIL, Experian & CRIF</div>
                </div>
              </div>
            </div>

            {/* 4. Compliance & Audit Monitoring */}
            <div id="compliance-and-audit-monitoring" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 lg:p-10 border border-forest-text/10 shadow-lg space-y-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-moss-accent/15 text-moss-accent rounded-2xl">
                    <FileCheck2 size={32} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-moss-accent block">Governance & Auditability</span>
                    <h3 className="text-2xl font-extrabold text-forest-text">Compliance & Audit Monitoring</h3>
                  </div>
                </div>
                <span className="px-3 py-1 bg-forest-text/5 text-forest-text text-xs font-bold rounded-full border border-forest-text/10">Immutable Lineage</span>
              </div>

              <p className="text-olive-detail leading-relaxed text-base">
                Every data inquiry, AI score calculation, manual score override, and final loan decision is cryptographically logged inside an immutable audit trail. Regulators and internal risk auditors can trace exact decision timelines, verify user timestamps (`x-user-uid`), and export compliance records mandated by RBI digital lending frameworks.
              </p>
            </div>

            {/* 5. Enterprise Security */}
            <div id="enterprise-security" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 lg:p-10 border border-forest-text/10 shadow-lg space-y-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-moss-accent/15 text-moss-accent rounded-2xl">
                    <Lock size={32} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-moss-accent block">Security & Multi-Tenancy</span>
                    <h3 className="text-2xl font-extrabold text-forest-text">Enterprise Security Architecture</h3>
                  </div>
                </div>
                <span className="px-3 py-1 bg-forest-text/5 text-forest-text text-xs font-bold rounded-full border border-forest-text/10">ISO 27001 / SOC2 Type II</span>
              </div>

              <p className="text-olive-detail leading-relaxed text-base">
                Security is foundational to our SaaS platform. We implement **Strict Tenant Isolation (`x-tenant-id`)** at both the API routing layer (`server.ts`) and database query layer (`MongoDB`). Cross-tenant data access is physically impossible unless explicitly authenticated as a certified `super_admin` service operator.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div className="p-4 border border-forest-text/10 rounded-2xl bg-sage-bg/30">
                  <h4 className="font-bold text-sm text-forest-text mb-1">AES-256 Encryption</h4>
                  <p className="text-xs text-olive-detail">All borrower sensitive PII and financial records are encrypted at rest across distributed MongoDB document shards.</p>
                </div>
                <div className="p-4 border border-forest-text/10 rounded-2xl bg-sage-bg/30">
                  <h4 className="font-bold text-sm text-forest-text mb-1">TLS 1.3 Transport</h4>
                  <p className="text-xs text-olive-detail">Zero-trust network boundaries with strict TLS 1.3 encryption on all internal microservice API communications.</p>
                </div>
                <div className="p-4 border border-forest-text/10 rounded-2xl bg-sage-bg/30">
                  <h4 className="font-bold text-sm text-forest-text mb-1">Strict RBAC Guards</h4>
                  <p className="text-xs text-olive-detail">Hierarchical enforcement (`super_admin` &gt; `tenant_admin` &gt; `underwriter` &gt; `credit_officer`) across all actions.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ==================== COMPANY & POLICIES SECTION ==================== */}
        <section id="company-section" className="space-y-12 pt-12 border-t border-forest-text/15">
          <div className="border-l-4 border-moss-accent pl-6 py-1">
            <h2 className="text-3xl font-extrabold tracking-tight">Company Data & Policies</h2>
            <p className="text-olive-detail text-base mt-1">Our mission, AI research initiatives, corporate governance, and data protection policies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* 1. About Iriskredx */}
            <div id="about-iriskredx" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-forest-text/10 shadow-lg space-y-4">
              <div className="flex items-center gap-3 text-moss-accent font-bold text-lg">
                <Building2 size={24} />
                <h3 className="text-2xl text-forest-text font-extrabold">About Iriskredx</h3>
              </div>
              <p className="text-olive-detail leading-relaxed text-sm">
                Founded by financial risk engineers and AI researchers, Iriskredx is on a mission to modernize corporate and enterprise underwriting. We empower commercial banks, non-banking financial companies (NBFCs), and private debt funds to make credit decisions with unprecedented speed, accuracy, and institutional governance.
              </p>
              <div className="pt-2 text-xs text-olive-detail font-bold space-y-1">
                <div>HQ Location: Bengaluru & Mumbai, India</div>
                <div>Global Coverage: Asia-Pacific & Middle East Enterprise Banking</div>
              </div>
            </div>

            {/* 2. AI Research */}
            <div id="ai-research" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-forest-text/10 shadow-lg space-y-4">
              <div className="flex items-center gap-3 text-moss-accent font-bold text-lg">
                <Rocket size={24} />
                <h3 className="text-2xl text-forest-text font-extrabold">AI Research & Labs</h3>
              </div>
              <p className="text-olive-detail leading-relaxed text-sm">
                Our Quantitative AI Research Lab continually publishes breakthroughs in Explainable Artificial Intelligence (XAI) for credit scoring. We focus specifically on solving emerging market accounting complexities, such as cash flow seasonality modeling, synthetic invoice detection, and non-linear macroeconomic stress testing.
              </p>
              <div className="pt-2 text-xs text-moss-accent font-bold">
                <span>Active Research Grants in Synthetic Credit Modeling (2026-2028)</span>
              </div>
            </div>

            {/* 3. Technology & Innovation */}
            <div id="technology-and-innovation" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-forest-text/10 shadow-lg space-y-4">
              <div className="flex items-center gap-3 text-moss-accent font-bold text-lg">
                <Cpu size={24} />
                <h3 className="text-2xl text-forest-text font-extrabold">Technology & Innovation</h3>
              </div>
              <p className="text-olive-detail leading-relaxed text-sm">
                Iriskredx is architected from the ground up on modern, cloud-native principles. We leverage high-performance asynchronous TypeScript/Node execution engines, React 19 reactive UI interfaces, and distributed MongoDB document clustering to ensure zero downtime and horizontal scalability across financial shards.
              </p>
            </div>

            {/* 4. Careers */}
            <div id="careers" className="scroll-mt-28 bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-forest-text/10 shadow-lg space-y-4">
              <div className="flex items-center gap-3 text-moss-accent font-bold text-lg">
                <Users size={24} />
                <h3 className="text-2xl text-forest-text font-extrabold">Careers at Iriskredx</h3>
              </div>
              <p className="text-olive-detail leading-relaxed text-sm">
                We are looking for exceptional quantitative risk analysts, senior full-stack systems architects, and machine learning engineers to join our high-impact team. If you are passionate about building the infrastructure that powers global financial institutions, explore our open positions.
              </p>
              <div className="pt-2 text-xs font-bold text-forest-text bg-sage-bg/80 px-4 py-2 rounded-xl border border-forest-text/10 w-fit">
                <span>Open Roles: Quantitative Credit Modeler, Node/React Principal Engineer</span>
              </div>
            </div>

          </div>

          {/* 5. Contact */}
          <div id="contact" className="scroll-mt-28 bg-forest-text text-sage-bg rounded-3xl p-8 lg:p-12 shadow-2xl space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-moss-accent/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="max-w-2xl space-y-3 relative z-10">
              <span className="text-xs font-bold text-moss-accent uppercase tracking-widest">Connect With Us</span>
              <h3 className="text-3xl font-extrabold">Contact Enterprise Support & Sales</h3>
              <p className="text-sage-bg/80 text-sm leading-relaxed">
                Whether you need custom data connector specifications, dedicated shard provisioning, or regulatory compliance verification documentation, our institutional teams are ready to assist.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 pt-2">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                <Mail className="text-moss-accent" size={24} />
                <div className="font-bold text-sm">Enterprise Sales & Onboarding</div>
                <div className="text-xs text-moss-accent font-mono">enterprise@iriskredx.ai</div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                <ShieldCheck className="text-moss-accent" size={24} />
                <div className="font-bold text-sm">Security & Compliance Office</div>
                <div className="text-xs text-moss-accent font-mono">security@iriskredx.ai</div>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                <Building2 className="text-moss-accent" size={24} />
                <div className="font-bold text-sm">Global Headquarters</div>
                <div className="text-xs text-sage-bg/80">Iriskredx Tower, Financial District, Bengaluru, India</div>
              </div>
            </div>
          </div>

          {/* 6. Privacy Policy */}
          <div id="privacy-policy" className="scroll-mt-28 bg-white/90 backdrop-blur-md rounded-3xl p-8 lg:p-12 border border-forest-text/10 shadow-xl space-y-8">
            <div className="flex items-center gap-3 border-b border-forest-text/10 pb-6">
              <FileText className="text-moss-accent" size={32} />
              <div>
                <h3 className="text-3xl font-extrabold text-forest-text">Iriskredx Data Protection & Privacy Policy</h3>
                <span className="text-xs font-bold text-olive-detail uppercase tracking-wider">Effective Date: January 1, 2026 | Regulatory Compliance Notice</span>
              </div>
            </div>

            <div className="space-y-6 text-sm text-olive-detail leading-relaxed font-normal">
              <div>
                <h4 className="font-bold text-forest-text text-base mb-2">1. Scope and Multi-Tenant Data Separation</h4>
                <p>
                  Iriskredx operates as an enterprise software service provider (`Data Processor`) for banks and financial institutions (`Data Controllers`). Under our multi-tenant architecture, each financial organization's borrower data (`financial statements, bank statements, GST filings, PAN verification data`) is partitioned into dedicated, cryptographically isolated tenant namespaces (`x-tenant-id`). Customer records from one tenant cannot be queried, aggregated, or exposed to any other tenant on the platform.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-forest-text text-base mb-2">2. Information Ingested and Processed</h4>
                <p>
                  We process business and corporate credit data required for loan appraisal and risk underwriting. This includes corporate statutory documents (`MCA filings`), accounting data (`GSTR-1, GSTR-3B`), and banking cash flow statements ingested via the Sahamati Account Aggregator (AA) framework or direct institutional file upload. We do not collect personal consumer browsing data or retail behavioral data unrelated to credit risk assessment.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-forest-text text-base mb-2">3. Data Retention and Archival Standards</h4>
                <p>
                  Borrower credit appraisal records and audit logs are retained strictly according to the statutory retention mandates of the financial jurisdiction (`e.g., 8 years under RBI Guidelines and Indian Companies Act`). Upon termination of a tenant agreement, all data partitions belonging to the institution are cryptographically shredded using DoD 5220.22-M sanitization protocols within 30 days of written instruction.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-forest-text text-base mb-2">4. Zero Third-Party Data Monetization</h4>
                <p>
                  Iriskredx does **not** sell, trade, rent, or monetize borrower data under any circumstances. Financial data ingested through our connectors is utilized solely for generating real-time risk scores and credit appraisal memos (`CAM`) for the authorizing underwriter within that tenant workspace.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-forest-text text-base mb-2">5. Security Incident Notification Protocol</h4>
                <p>
                  In the event of any confirmed security event affecting a tenant partition, our Enterprise Security Office (`security@iriskredx.ai`) enforces a mandatory 24-hour incident notification protocol to the authorized `tenant_admin` and statutory regulatory authorities (`CERT-In / RBI`).
                </p>
              </div>
            </div>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="bg-forest-text text-sage-bg py-12 px-6 lg:px-12 border-t border-white/10 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <BrainCircuit className="text-moss-accent w-6 h-6" />
            <span className="font-bold text-lg">Iriskredx AI Platform</span>
          </div>
          <div className="text-xs text-sage-bg/70">
            © 2026 Iriskredx AI. Enterprise Decision Intelligence & Multi-Tenant SaaS Platform. All rights reserved.
          </div>
          <div className="flex gap-6 text-xs font-bold text-moss-accent">
            <button onClick={() => scrollToSection('privacy-policy')} className="hover:underline">Privacy Policy</button>
            <button onClick={() => scrollToSection('enterprise-security')} className="hover:underline">Security Specs</button>
            <button onClick={() => navigate('/')} className="hover:underline">Home</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
