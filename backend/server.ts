import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase, getCollection } from './database.js';
import { generateAnalysisReport } from './groq.js';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

function getTenantQuery(req: any, baseQuery: any = {}) {
  const tenantId = req.headers['x-tenant-id'];
  const userRole = req.headers['x-user-role'];
  if (userRole === 'super_admin') {
    return baseQuery;
  }
  return { ...baseQuery, tenantId: tenantId || 'unassigned' };
}

// GET /
app.get('/', (req, res) => {
  res.send('Iriskredx Risk Engine API is running.');
});

// GET /api/applications
app.get('/api/applications', async (req, res) => {
  try {
    const collection = getCollection('applications');
    const query = getTenantQuery(req);
    const apps = await collection.find(query).toArray();
    res.json({ success: true, data: apps });
  } catch (error: any) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/applications/:id
app.get('/api/applications/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const collection = getCollection('applications');
    const query = getTenantQuery(req, { id });
    const appData = await collection.findOne(query);
    if (!appData) {
      return res.status(404).json({ success: false, error: 'Application not found.' });
    }
    res.json({ success: true, data: appData });
  } catch (error: any) {
    console.error('Error fetching application:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/applications
app.post('/api/applications', async (req, res) => {
  try {
    const { companyName, industry, location, amount } = req.body;
    if (!companyName || !industry || !location || !amount) {
      return res.status(400).json({ success: false, error: 'Missing required application fields.' });
    }

    const tenantId = req.headers['x-tenant-id'] || 'unassigned';
    const userUid = req.headers['x-user-uid'] || 'system';

    const usersCol = getCollection('users');
    const userProfile = await usersCol.findOne({ uid: userUid });
    const userName = userProfile?.displayName || 'John Doe';

    const id = Date.now().toString(); // unique string ID
    const newApp = {
      id,
      tenantId,
      companyName,
      industry,
      location,
      amount: Number(amount),
      status: 'draft' as const,
      riskScore: 0,
      lastUpdated: 'Just now',
      exposure: Number(amount),
      defaultProbability: 0,
      confidenceLevel: 0,
      aiRecommendationTitle: 'Awaiting Analysis',
      aiRecommendationNotes: 'The analysis pipeline has not been initiated for this company yet.',
      riskIndicators: [],
      insights: [],
      comparisonData: [],
      revenueData: [],
      cashFlowData: [],
      sentimentData: [],
      timelineEvents: [],
      suggestedConditions: [],
      creditMemo: '',
      decision: null,
      decisionNotes: '',
      interestRate: 8.5,
      tenure: 36,
      processingFee: Math.round(Number(amount) * 0.005),
      uploadedFiles: []
    };

    const collection = getCollection('applications');
    await collection.insertOne(newApp);

    // Add audit log
    const auditLogs = getCollection('audit_logs');
    await auditLogs.insertOne({
      tenantId,
      timestamp: new Date().toISOString(),
      type: 'upload',
      user: userName,
      details: `Created new credit application for ${companyName} (${industry})`
    });

    res.json({ success: true, data: newApp });
  } catch (error: any) {
    console.error('Error creating application:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/applications/:id/analyze
app.post('/api/applications/:id/analyze', async (req, res) => {
  try {
    const { id } = req.params;
    const { files } = req.body;

    const collection = getCollection('applications');
    const query = getTenantQuery(req, { id });
    const appData = await collection.findOne(query);
    if (!appData) {
      return res.status(404).json({ success: false, error: 'Application not found.' });
    }

    // Set status to analyzing
    await collection.updateOne({ id }, { $set: { status: 'analyzing', lastUpdated: 'Just now' } });

    // Log analysis start
    const auditLogs = getCollection('audit_logs');
    await auditLogs.insertOne({
      tenantId: appData.tenantId,
      timestamp: new Date().toISOString(),
      type: 'analysis_start',
      user: 'System',
      details: `Started AI risk analysis pipeline for ${appData.companyName}`
    });

    // Run Groq AI pipeline
    const fileNames = files ? files.map((f: any) => f.name) : ['GST_Statements.pdf', 'Bank_Register.xlsx'];
    const aiReport = await generateAnalysisReport(
      appData.companyName,
      appData.industry,
      appData.location,
      appData.amount,
      fileNames
    );

    // Save Groq output to Mongo
    const updatePayload = {
      status: 'ready' as const,
      riskScore: aiReport.riskScore,
      defaultProbability: aiReport.defaultProbability,
      confidenceLevel: aiReport.confidenceLevel,
      aiRecommendationTitle: aiReport.aiRecommendationTitle,
      aiRecommendationNotes: aiReport.aiRecommendationNotes,
      riskIndicators: aiReport.riskIndicators,
      insights: aiReport.insights,
      comparisonData: aiReport.comparisonData,
      revenueData: aiReport.revenueData,
      cashFlowData: aiReport.cashFlowData,
      sentimentData: aiReport.sentimentData,
      timelineEvents: aiReport.timelineEvents,
      suggestedConditions: aiReport.suggestedConditions,
      creditMemo: aiReport.creditMemo,
      lastUpdated: 'Just now',
      uploadedFiles: files || []
    };

    await collection.updateOne({ id }, { $set: updatePayload });

    // Log analysis complete
    await auditLogs.insertOne({
      tenantId: appData.tenantId,
      timestamp: new Date().toISOString(),
      type: 'analysis_complete',
      user: 'System',
      details: `Analysis completed for ${appData.companyName} with ${aiReport.confidenceLevel}% confidence. Risk Score: ${aiReport.riskScore}.`
    });

    // Add notification
    const notifications = getCollection('notifications');
    await notifications.insertOne({
      id: Date.now().toString(),
      tenantId: appData.tenantId,
      type: aiReport.riskScore > 65 ? 'success' : 'warning',
      message: `Analysis completed for ${appData.companyName}. Risk Score: ${aiReport.riskScore}.`,
      timestamp: 'Just now',
      read: false
    });

    res.json({ success: true, message: 'Analysis completed successfully!' });
  } catch (error: any) {
    console.error('Error analyzing application:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/applications/:id/decision
app.post('/api/applications/:id/decision', async (req, res) => {
  try {
    const { id } = req.params;
    const { decision, decisionNotes, suggestedConditions, interestRate, tenure, processingFee } = req.body;
    const userUid = req.headers['x-user-uid'] || 'system';

    const usersCol = getCollection('users');
    const userProfile = await usersCol.findOne({ uid: userUid });
    const userName = userProfile?.displayName || 'John Doe';

    const collection = getCollection('applications');
    const query = getTenantQuery(req, { id });
    const appData = await collection.findOne(query);
    if (!appData) {
      return res.status(404).json({ success: false, error: 'Application not found.' });
    }

    let nextStatus: 'approved' | 'rejected' | 'ready' = 'ready';
    if (decision === 'approve') nextStatus = 'approved';
    if (decision === 'reject') nextStatus = 'rejected';

    const updatePayload: any = {
      decision,
      decisionNotes,
      status: nextStatus,
      lastUpdated: 'Just now'
    };

    if (suggestedConditions) updatePayload.suggestedConditions = suggestedConditions;
    if (interestRate !== undefined) updatePayload.interestRate = Number(interestRate);
    if (tenure !== undefined) updatePayload.tenure = Number(tenure);
    if (processingFee !== undefined) updatePayload.processingFee = Number(processingFee);

    await collection.updateOne({ id }, { $set: updatePayload });

    // Log decision in audit logs
    const auditLogs = getCollection('audit_logs');
    await auditLogs.insertOne({
      tenantId: appData.tenantId,
      timestamp: new Date().toISOString(),
      type: 'decision',
      user: userName,
      details: `Credit decision submitted: ${decision.toUpperCase()} for ${appData.companyName}.`
    });

    // Add notification
    const notifications = getCollection('notifications');
    await notifications.insertOne({
      id: Date.now().toString(),
      tenantId: appData.tenantId,
      type: decision === 'approve' ? 'success' : 'info',
      message: `Application for ${appData.companyName} has been ${decision}d.`,
      timestamp: 'Just now',
      read: false
    });

    res.json({ success: true, message: 'Decision stored successfully!' });
  } catch (error: any) {
    console.error('Error submitting decision:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/audit-logs
app.get('/api/audit-logs', async (req, res) => {
  try {
    const collection = getCollection('audit_logs');
    const query = getTenantQuery(req);
    const logs = await collection.find(query).sort({ timestamp: -1 }).toArray();
    res.json({ success: true, data: logs });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/notifications
app.get('/api/notifications', async (req, res) => {
  try {
    const collection = getCollection('notifications');
    const query = getTenantQuery(req);
    const notifies = await collection.find(query).sort({ id: -1 }).toArray();
    res.json({ success: true, data: notifies });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/notifications/:id/read
app.post('/api/notifications/:id/read', async (req, res) => {
  try {
    const { id } = req.params;
    const collection = getCollection('notifications');
    await collection.updateOne({ id }, { $set: { read: true } });
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/feature-status
app.get('/api/feature-status', async (req, res) => {
  try {
    const col = getCollection('reference_data');
    const doc = await col.findOne({ id: 'features' });
    res.json({ success: true, data: doc?.data || {} });
  } catch(e: any) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// GET /api/demo-config
app.get('/api/demo-config', async (req, res) => {
  try {
    const col = getCollection('reference_data');
    const doc = await col.findOne({ id: 'demo_config' });
    res.json({ success: true, data: doc?.data || { enabled: true } });
  } catch(e: any) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// GET /api/demo-status
app.get('/api/demo-status', async (req, res) => {
  try {
    const col = getCollection('reference_data');
    const doc = await col.findOne({ id: 'demo_status' });
    res.json({ success: true, data: doc?.data || [] });
  } catch(e: any) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// GET /api/reference-data/:type
app.get('/api/reference-data/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const col = getCollection('reference_data');
    const doc = await col.findOne({ id: type });
    if (!doc) {
      return res.status(404).json({ success: false, error: 'Reference data not found' });
    }
    res.json({ success: true, data: doc.data });
  } catch(e: any) {
    res.status(500).json({ success: false, error: e.message });
  }
});

// POST /api/schedule-demo
app.post('/api/schedule-demo', (req, res) => {
  res.json({ success: true, data: { message: 'Demo scheduled successfully!' } });
});

// POST /api/user-action
app.post('/api/user-action', (req, res) => {
  res.json({ success: true, data: { message: 'Action processed.' } });
});

// POST /api/users/sync
app.post('/api/users/sync', async (req, res) => {
  try {
    const { uid, email, displayName, photoURL, phoneNumber, providerId, role, tenantId, tenantName } = req.body;
    if (!uid) {
      return res.status(400).json({ success: false, error: 'Missing user UID.' });
    }
    const collection = getCollection('users');
    const existingUser = await collection.findOne({ uid });

    // Reject users who are not in the DB and haven't explicitly filled the registration form
    if (!existingUser && !role && !tenantId && !tenantName) {
      return res.status(403).json({ success: false, error: 'User not registered. Please sign up or contact your administrator.' });
    }

    let finalRole = existingUser?.role || role || 'credit_officer';
    let finalTenantId = existingUser?.tenantId || tenantId || 'unassigned';

    // Auto-onboard new tenant
    if (tenantName && !existingUser) {
      const tenantsCol = getCollection('tenants');
      const lowerName = tenantName.toLowerCase().replace(/\s+/g, '-');
      const tenantKey = `tenant-${lowerName}-${Date.now().toString().slice(-4)}`;
      await tenantsCol.insertOne({
        id: tenantKey,
        name: tenantName,
        createdAt: new Date().toISOString()
      });
      finalTenantId = tenantKey;
      finalRole = 'tenant_admin';
    }

    const userData = {
      uid,
      email: email || '',
      displayName: displayName || '',
      photoURL: photoURL || '',
      phoneNumber: phoneNumber || '',
      providerId: providerId || '',
      role: finalRole,
      tenantId: finalTenantId,
      lastLogin: new Date().toISOString()
    };

    if (existingUser) {
      await collection.updateOne({ uid }, { $set: { lastLogin: userData.lastLogin } });
    } else {
      await collection.insertOne({ ...userData, createdAt: new Date().toISOString() });
    }

    // Return the full updated profile
    res.json({ success: true, data: { ...existingUser, ...userData } });
  } catch (error: any) {
    console.error('Error syncing user data:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/tenants
app.get('/api/tenants', async (req, res) => {
  try {
    const collection = getCollection('tenants');
    let tenants = await collection.find({}).toArray();
    if (tenants.length === 0) {
      tenants = [
        { id: 'tenant-acme-fincorp', name: 'Acme FinCorp', createdAt: new Date().toISOString() },
        { id: 'tenant-vanguard-capital', name: 'Vanguard Capital', createdAt: new Date().toISOString() }
      ] as any[];
      await collection.insertMany(tenants);
    }
    res.json({ success: true, data: tenants });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/tenants
app.post('/api/tenants', async (req, res) => {
  try {
    const { name, contactEmail, volume, policy, status } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, error: 'Missing tenant name.' });
    }
    const collection = getCollection('tenants');
    const id = `tenant-${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const newTenant = {
      id,
      name,
      contactEmail: contactEmail || `admin@${name.toLowerCase().replace(/\s+/g, '')}.com`,
      volume: volume || 'Standard Tier',
      policy: policy || 'Standard Commercial Lending',
      status: status || 'active',
      createdAt: new Date().toISOString()
    };
    await collection.insertOne(newTenant);
    res.json({ success: true, data: newTenant });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

async function bootstrapReferenceData() {
  const collection = getCollection('reference_data');
  const count = await collection.countDocuments();
  if (count === 0) {
    console.log('Bootstrapping reference data...');
    await collection.insertMany([
      { id: 'industries', data: ["Industrial Goods", "Software", "Renewables", "Retail", "Healthcare", "Agriculture", "Infrastructure"] },
      { id: 'roles', data: [
        { id: "credit_officer", label: "Credit Officer (Read-only analytics)" }, 
        { id: "underwriter", label: "Underwriter (Approve / Reject loans)" }, 
        { id: "super_admin", label: "Platform Super Admin (Service Provider)" }
      ]},
      { id: 'features', data: { 'schedule-demo': true, 'user-feedback': true, 'advanced-analytics': true } },
      { id: 'demo_config', data: { enabled: true } },
      { id: 'demo_status', data: ['10:00 AM', '1:00 PM', '3:30 PM'] }
    ]);
  }
}

// Connect DB and listen
connectToDatabase().then(async () => {
  await bootstrapReferenceData();
  app.listen(PORT, () => {
    console.log(`Express server running on http://localhost:${PORT}`);
  });
}).catch((err: any) => {
  console.error('Failed to bootstrap Express server with MongoDB:', err);
});
