import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell,
  FunnelChart,
  Funnel,
  LabelList
} from 'recharts';
import { motion } from 'motion/react';
import { TrendingUp, ShieldAlert, CheckCircle2, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';

const COLORS = ['#1D4128', '#869E2F', '#5F6F50', '#E5E9DE'];

const funnelData = [
  { value: 100, name: 'Applications', fill: '#1D4128' },
  { value: 80, name: 'Analyzed', fill: '#869E2F' },
  { value: 50, name: 'Credit Ready', fill: '#5F6F50' },
  { value: 30, name: 'Approved', fill: '#1D4128' },
];

interface PortfolioAnalyticsProps {
  applications?: any[];
}

export const PortfolioAnalytics: React.FC<PortfolioAnalyticsProps> = ({ applications = [] }) => {
  // 1. Total Exposure
  const totalExposure = applications.reduce((sum, app) => sum + (app.amount || 0), 0);
  
  // 2. High Risk Loans (score < 60 and has been rated)
  const highRiskApps = applications.filter(app => app.riskScore > 0 && app.riskScore < 60);
  const highRiskCount = highRiskApps.length;

  // 3. Approval Rate (Approved / Decided)
  const approvedApps = applications.filter(app => app.status === 'approved');
  const rejectedApps = applications.filter(app => app.status === 'rejected');
  const totalDecided = approvedApps.length + rejectedApps.length;
  const approvalRate = totalDecided > 0 ? Math.round((approvedApps.length / totalDecided) * 100) : 0;

  // 4. Average Risk Score
  const appsWithScores = applications.filter(app => app.riskScore > 0);
  const avgRiskScore = appsWithScores.length > 0 
    ? Math.round(appsWithScores.reduce((sum, app) => sum + app.riskScore, 0) / appsWithScores.length)
    : 0;

  // 5. Risk Distribution (Low Risk >= 80, Medium Risk 60-80, High Risk < 60)
  const lowRisk = applications.filter(app => app.riskScore >= 80).length;
  const medRisk = applications.filter(app => app.riskScore >= 60 && app.riskScore < 80).length;
  const highRisk = applications.filter(app => app.riskScore > 0 && app.riskScore < 60).length;
  const totalRated = lowRisk + medRisk + highRisk;

  const riskDistribution = totalRated > 0 
    ? [
        { name: 'Low Risk', value: Math.round((lowRisk / totalRated) * 100) },
        { name: 'Medium Risk', value: Math.round((medRisk / totalRated) * 100) },
        { name: 'High Risk', value: Math.round((highRisk / totalRated) * 100) }
      ]
    : [];

  // 6. Sector Exposure
  const sectorMap: { [key: string]: number } = {};
  applications.forEach(app => {
    const ind = app.industry || 'Other';
    sectorMap[ind] = (sectorMap[ind] || 0) + (app.amount || 0);
  });
  
  const sectorExposure = Object.keys(sectorMap).length > 0
    ? Object.keys(sectorMap).map(name => ({
        name: name.split(' ')[0], // short name
        value: totalExposure > 0 ? Math.round((sectorMap[name] / totalExposure) * 100) : 0
      }))
    : [];

  // 7. Funnel Data
  const funnelData = [
    { value: applications.length, name: 'Applications', fill: '#1D4128' },
    { value: applications.filter(app => app.riskScore > 0).length, name: 'Analyzed', fill: '#869E2F' },
    { value: applications.filter(app => app.status === 'ready').length, name: 'Credit Ready', fill: '#5F6F50' },
    { value: approvedApps.length, name: 'Approved', fill: '#1D4128' },
  ];

  return (
    <div className="space-y-6 mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-sage flex items-center gap-4">
          <div className="w-12 h-12 bg-forest-text/5 rounded-xl flex items-center justify-center text-forest-text">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-olive-detail">Total Exposure</p>
            <p className="text-xl font-bold">${(totalExposure / 1000000).toFixed(1)}M</p>
          </div>
        </div>
        <div className="card-sage flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-800/5 rounded-xl flex items-center justify-center text-orange-800">
            <ShieldAlert size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-olive-detail">High Risk Loans</p>
            <p className="text-xl font-bold">{highRiskCount}</p>
          </div>
        </div>
        <div className="card-sage flex items-center gap-4">
          <div className="w-12 h-12 bg-forest-text/5 rounded-xl flex items-center justify-center text-forest-text">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-olive-detail">Approval Rate</p>
            <p className="text-xl font-bold">{approvalRate}%</p>
          </div>
        </div>
        <div className="card-sage flex items-center gap-4">
          <div className="w-12 h-12 bg-moss-accent/10 rounded-xl flex items-center justify-center text-moss-accent">
            <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-olive-detail">Avg. Risk Score</p>
            <p className="text-xl font-bold">{avgRiskScore}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card-sage lg:col-span-1">
          <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
            <PieChartIcon size={16} className="text-moss-accent" />
            Risk Distribution
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height={192} minWidth={0} minHeight={0} debounce={100}>
              <PieChart>
                <Pie
                  data={riskDistribution}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex justify-center gap-4">
            {riskDistribution.map((entry, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                <span className="text-[10px] font-bold text-olive-detail">{entry.name} ({entry.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-sage lg:col-span-1">
          <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
            <BarChart3 size={16} className="text-moss-accent" />
            Sector Concentration
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height={192} minWidth={0} minHeight={0} debounce={100}>
              <BarChart data={sectorExposure}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1D412810" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5F6F50', fontSize: 10 }} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="value" fill="#1D4128" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-sage lg:col-span-1">
          <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={16} className="text-moss-accent" />
            Approval Pipeline
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height={192} minWidth={0} minHeight={0} debounce={100}>
              <FunnelChart>
                <Tooltip />
                <Funnel
                  dataKey="value"
                  data={funnelData}
                  isAnimationActive
                >
                  <LabelList position="right" fill="#1D4128" stroke="none" dataKey="name" />
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
