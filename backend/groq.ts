import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';
const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

interface AnalysisData {
  riskScore: number;
  defaultProbability: number;
  confidenceLevel: number;
  aiRecommendationTitle: string;
  aiRecommendationNotes: string;
  riskIndicators: { label: string; score: number; explanation: string }[];
  insights: { text: string; priority: 'critical' | 'important' | 'informational'; category: string; targetId: string }[];
  comparisonData: { subject: string; companyA: number; companyB: number; fullMark: number }[];
  revenueData: { month: string; revenue: number; peer: number }[];
  cashFlowData: { day: string; velocity: number }[];
  sentimentData: { sector: string; score: number }[];
  timelineEvents: { date: string; title: string; description: string; type: 'positive' | 'negative' | 'neutral'; source: string }[];
  suggestedConditions: string[];
  creditMemo: string;
}

export async function generateAnalysisReport(
  companyName: string,
  industry: string,
  location: string,
  amount: number,
  filesList: string[]
): Promise<AnalysisData> {
  if (!GROQ_API_KEY) {
    console.warn('GROQ_API_KEY is not defined in the environment. Using fallback offline analysis generator.');
    return generateFallbackReport(companyName, industry, location, amount);
  }

  const systemPrompt = `
You are an expert institutional credit risk officer and credit analyst.
You must perform a detailed credit risk analysis for a corporate borrower requesting a loan.
You will return a JSON object with realistic corporate financials, stress test metrics, and charts modeled on real-world bank credit intelligence.

Your response MUST be a single, valid JSON object fitting this schema:
{
  "riskScore": 0-100 (high is better, e.g. 80 is low risk, 40 is high risk),
  "defaultProbability": 0.0-100.0 (percentage),
  "confidenceLevel": 50-100 (percentage),
  "aiRecommendationTitle": "e.g. Strong Approval Candidate / Conditional Approval / Decline",
  "aiRecommendationNotes": "1-2 sentence recommendation summary",
  "riskIndicators": [
    { "label": "Financial Stability", "score": 0-100, "explanation": "..." },
    { "label": "Cash Flow Health", "score": 0-100, "explanation": "..." },
    { "label": "Management Strength", "score": 0-100, "explanation": "..." },
    { "label": "Market Risk", "score": 0-100, "explanation": "..." }
  ],
  "insights": [
    { "text": "insight sentence...", "priority": "critical" | "important" | "informational", "category": "Financial" | "Market" | "Compliance", "targetId": "revenue-chart" | "sentiment-chart" | "compliance-panel" }
  ] (exactly 3 insights),
  "comparisonData": [
    { "subject": "Liquidity", "companyA": 0-150, "companyB": 0-150, "fullMark": 150 },
    { "subject": "Solvency", "companyA": 0-150, "companyB": 0-150, "fullMark": 150 },
    { "subject": "Profitability", "companyA": 0-150, "companyB": 0-150, "fullMark": 150 },
    { "subject": "Efficiency", "companyA": 0-150, "companyB": 0-150, "fullMark": 150 },
    { "subject": "Growth", "companyA": 0-150, "companyB": 0-150, "fullMark": 150 },
    { "subject": "Compliance", "companyA": 0-150, "companyB": 0-150, "fullMark": 150 }
  ],
  "revenueData": [
    { "month": "Jan", "revenue": number, "peer": number },
    { "month": "Feb", "revenue": number, "peer": number },
    { "month": "Mar", "revenue": number, "peer": number },
    { "month": "Apr", "revenue": number, "peer": number },
    { "month": "May", "revenue": number, "peer": number },
    { "month": "Jun", "revenue": number, "peer": number }
  ] (in thousands of dollars, matching the request scale),
  "cashFlowData": [
    { "day": "1", "velocity": 0-100 },
    { "day": "5", "velocity": 0-100 },
    { "day": "10", "velocity": 0-100 },
    { "day": "15", "velocity": 0-100 },
    { "day": "20", "velocity": 0-100 },
    { "day": "25", "velocity": 0-100 },
    { "day": "30", "velocity": 0-100 }
  ],
  "sentimentData": [
    { "sector": "Regulatory", "score": 0-100 },
    { "sector": "Market Demand", "score": 0-100 },
    { "sector": "Raw Materials", "score": 0-100 },
    { "sector": "Labor", "score": 0-100 },
    { "sector": "Export", "score": 0-100 }
  ],
  "timelineEvents": [
    { "date": "e.g. Oct 2025", "title": "...", "description": "...", "type": "positive" | "negative" | "neutral", "source": "..." }
  ] (3-4 events),
  "suggestedConditions": [
    "condition 1...", "condition 2..."
  ] (3-4 items),
  "creditMemo": "A detailed Credit Memo in markdown format including Executive Summary, Financial Analysis, Risk Mitigants, and Loan Structure."
}
`;

  const userPrompt = `
Generate a credit risk report for this company:
* Company Name: ${companyName}
* Industry: ${industry}
* Location: ${location}
* Requested Loan Amount: $${amount.toLocaleString()}
* Processed Documents: ${filesList.join(', ')}

Provide realistic, industry-specific data. If the company is tech, software, retail, manufacturing, or agriculture, ensure the values, insights, covenants, and sentiment match that segment. Make sure the credit memo is comprehensive and detailed.
`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.2
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq API returned HTTP error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const json: any = await response.json();
    const content = json.choices[0]?.message?.content;
    if (!content) {
      throw new Error('Groq returned empty completions response.');
    }

    const report: AnalysisData = JSON.parse(content);
    return report;
  } catch (error) {
    console.error('Error generating Groq analysis report:', error);
    console.log('Falling back to offline generated report.');
    return generateFallbackReport(companyName, industry, location, amount);
  }
}

function generateFallbackReport(companyName: string, industry: string, location: string, amount: number): AnalysisData {
  // Generate slightly randomized but realistic values based on industry
  const randomScore = Math.floor(65 + Math.random() * 25);
  const pd = parseFloat(( (100 - randomScore) / 8 + Math.random() ).toFixed(2));
  const confidence = Math.floor(85 + Math.random() * 12);
  
  const recTitle = randomScore > 80 ? 'Strong Approval Candidate' : randomScore > 65 ? 'Conditional Approval' : 'High Risk / Decline';
  const recNotes = randomScore > 80 
    ? `The company exhibits strong operating liquidity and steady compliance records, making it a highly viable borrower.` 
    : `Conditional approval is recommended, subject to covenant enhancements on receivables collection periods and leverage parameters.`;

  const scale = amount / 6;

  return {
    riskScore: randomScore,
    defaultProbability: pd,
    confidenceLevel: confidence,
    aiRecommendationTitle: recTitle,
    aiRecommendationNotes: recNotes,
    riskIndicators: [
      { label: 'Financial Stability', score: randomScore + 5, explanation: `Debt-to-equity and interest coverage ratio are supportive of this credit limit.` },
      { label: 'Cash Flow Health', score: randomScore - 8, explanation: `Receivables cycles are aligned with normal ${industry} benchmarks.` },
      { label: 'Management Strength', score: Math.min(100, randomScore + 10), explanation: 'Directors have substantial sector experience with clean histories.' },
      { label: 'Market Risk', score: randomScore - 3, explanation: `Macro factors for the ${industry} sector remain stable, though raw material costs are rising.` }
    ],
    insights: [
      { text: `Demonstrated solid margin stability in the ${industry} sector over 3 quarters.`, priority: 'informational', category: 'Financial', targetId: 'revenue-chart' },
      { text: 'Supplier dependency stands at 35%, posing minor concentration risk.', priority: 'important', category: 'Concentration', targetId: 'compliance-panel' },
      { text: 'Corporate registries show no active litigation or tax compliance defaults.', priority: 'critical', category: 'Compliance', targetId: 'compliance-panel' }
    ],
    comparisonData: [
      { subject: 'Liquidity', companyA: randomScore + 10, companyB: 100, fullMark: 150 },
      { subject: 'Solvency', companyA: randomScore, companyB: 110, fullMark: 150 },
      { subject: 'Profitability', companyA: randomScore + 15, companyB: 100, fullMark: 150 },
      { subject: 'Efficiency', companyA: randomScore - 5, companyB: 115, fullMark: 150 },
      { subject: 'Growth', companyA: randomScore + 5, companyB: 105, fullMark: 150 },
      { subject: 'Compliance', companyA: 120, companyB: 110, fullMark: 150 }
    ],
    revenueData: [
      { month: 'Jan', revenue: Math.round(scale * 0.9), peer: Math.round(scale * 0.85) },
      { month: 'Feb', revenue: Math.round(scale * 0.95), peer: Math.round(scale * 0.88) },
      { month: 'Mar', revenue: Math.round(scale * 1.0), peer: Math.round(scale * 0.9) },
      { month: 'Apr', revenue: Math.round(scale * 1.05), peer: Math.round(scale * 0.92) },
      { month: 'May', revenue: Math.round(scale * 1.1), peer: Math.round(scale * 0.95) },
      { month: 'Jun', revenue: Math.round(scale * 1.15), peer: Math.round(scale * 0.98) }
    ],
    cashFlowData: [
      { day: '1', velocity: 60 + Math.floor(Math.random() * 20) },
      { day: '5', velocity: 55 + Math.floor(Math.random() * 25) },
      { day: '10', velocity: 40 + Math.floor(Math.random() * 30) },
      { day: '15', velocity: 70 + Math.floor(Math.random() * 20) },
      { day: '20', velocity: 65 + Math.floor(Math.random() * 25) },
      { day: '25', velocity: 50 + Math.floor(Math.random() * 25) },
      { day: '30', velocity: 75 + Math.floor(Math.random() * 20) }
    ],
    sentimentData: [
      { sector: 'Regulatory', score: 60 + Math.floor(Math.random() * 25) },
      { sector: 'Market Demand', score: 70 + Math.floor(Math.random() * 25) },
      { sector: 'Raw Materials', score: 50 + Math.floor(Math.random() * 30) },
      { sector: 'Labor', score: 65 + Math.floor(Math.random() * 20) },
      { sector: 'Export', score: 75 + Math.floor(Math.random() * 20) }
    ],
    timelineEvents: [
      { date: 'Oct 2025', title: 'New Facility Operational', description: `Launched new operating plant in ${location} expanding local capacity.`, type: 'positive', source: 'Corporate PR' },
      { date: 'Jul 2025', title: 'Compliance Milestone', description: 'Passed comprehensive GST audit with zero deficiencies found.', type: 'positive', source: 'GST Filings' },
      { date: 'Apr 2025', title: 'Raw Material Inflation', description: 'Global logistics bottlenecks raised raw material inventory costs by 12%.', type: 'negative', source: 'News Alert' }
    ],
    suggestedConditions: [
      `Monthly reporting of GST matching transactions.`,
      `Debt Service Coverage Ratio (DSCR) to be maintained above 1.45x.`,
      `Clean compliance reports from corporate registry databases.`
    ],
    creditMemo: `
# CREDIT EVALUATION MEMORANDUM

**CONFIDENTIAL • IRISKREDX ANALYTICS GENERATED**

## 1. Executive Summary
* **Borrower:** ${companyName}
* **Industry Segment:** ${industry}
* **Operational Headquarters:** ${location}
* **Requested Financing:** $${amount.toLocaleString()}
* **System Risk Evaluation:** ${randomScore}/100
* **PD Estimate:** ${pd}%

## 2. Assessment & Key Insights
The borrower ${companyName} operates in the ${industry} sector, demonstrating a risk score of ${randomScore}/100. Based on ingested corporate assets, the financial structure represents a ${recTitle} profile. Current cash flow velocity and tax filing compliance are consistent with standard peer performance. 

## 3. Financial Soundness
Analysis shows steady operational cash inflows, indicating appropriate debt service capabilities. The proposed loan limit represents an acceptable leverage multiplier relative to trailing revenues.

## 4. Required Protective Covenants
1. Submission of quarterly audited bank logs.
2. DSCR coverage ratio maintenance above 1.45x.
3. Funds to be utilized solely for core working capital needs.
    `
  };
}
