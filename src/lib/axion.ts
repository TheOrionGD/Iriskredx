/**
 * axion.ts
 * Centralized API module for Iriskredx frontend.
 * Incorporates simulated endpoints for feature flags and form submissions.
 * Replace the setTimeout delays with proper fetch/axios calls for the backend.
 */

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
}

export interface FeatureStatus {
    [featureKey: string]: boolean;
}

// Expose global state for non-React contexts
let _isBackendConnected = false;
let _globalFeatures: FeatureStatus = {};

export const isBackendConnected = (): boolean => _isBackendConnected;
export const isFeatureAvailable = (featureName: string): boolean => !!_globalFeatures[featureName];

export const updateGlobalBackendState = (connected: boolean, features: FeatureStatus) => {
    _isBackendConnected = connected;
    _globalFeatures = features;
};

// Add generic console.alert if it doesn't exist for immediate developer feedback
if (typeof console !== 'undefined' && !(console as any).alert) {
    (console as any).alert = (msg: string) => console.warn(`[ALERT] ${msg}`);
}

// Simulated backend connection state (used for testing offline mode)
let SIMULATE_OFFLINE = false;

export const setSimulateOffline = (status: boolean) => {
    SIMULATE_OFFLINE = status;
};

/**
 * HOC/Decorator pattern to wrap backend-dependent functions.
 * Prevents execution and logs a console alert if backend/feature is unavailable.
 */
export const withBackendCheck = <T extends (...args: any[]) => any>(
    featureName: string,
    action: T
): T => {
    return ((...args: any[]) => {
        if (!isBackendConnected() || !isFeatureAvailable(featureName)) {
            if ((console as any).alert) {
                (console as any).alert(`Backend not connected. Feature ${featureName} cannot run.`);
            }
            return;
        }
        return action(...args);
    }) as unknown as T;
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * GET /api/feature-status
 * Checks availability for all backend-dependent features.
 */
export const fetchFeatureStatus = async (): Promise<ApiResponse<FeatureStatus>> => {
    if (SIMULATE_OFFLINE) {
        return { success: false, error: 'Backend unreachable.' };
    }
    try {
        const response = await fetch('/api/feature-status');
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * GET /api/reference-data/:type
 * Fetch reference data list (e.g. industries, roles)
 */
export const fetchReferenceData = async (type: string): Promise<ApiResponse<any>> => {
    if (SIMULATE_OFFLINE) {
        return { success: false, error: 'Backend unreachable.' };
    }
    try {
        const response = await fetch(`/api/reference-data/${type}`);
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * GET /api/demo-config
 * Feature flag specific to the Schedule Demo feature.
 */
export const fetchDemoConfig = async (): Promise<ApiResponse<{ enabled: boolean }>> => {
    if (SIMULATE_OFFLINE) return { success: false, error: 'Offline' };
    try {
        const response = await fetch('/api/demo-config');
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * GET /api/demo-status
 * Fetch available demo slots.
 */
export const fetchDemoStatus = async (): Promise<ApiResponse<string[]>> => {
    if (SIMULATE_OFFLINE) return { success: false, error: 'Offline' };
    try {
        const response = await fetch('/api/demo-status');
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * POST /api/schedule-demo
 * Submit demo request
 */
export const submitDemoRequest = async (payload: { name: string, email: string, date: string }): Promise<ApiResponse> => {
    if (SIMULATE_OFFLINE) return { success: false, error: 'Connection failed. Please try again later.' };
    try {
        const response = await fetch('/api/schedule-demo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * POST /api/user-action
 * General backend action handler
 */
export const submitUserAction = async (actionType: string, payload: any): Promise<ApiResponse> => {
    if (SIMULATE_OFFLINE) return { success: false, error: 'Backend not connected.' };
    try {
        const response = await fetch('/api/user-action', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ actionType, ...payload })
        });
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * GET /api/applications
 * Fetch list of all credit applications.
 */
export const fetchApplications = async (): Promise<ApiResponse<any[]>> => {
    try {
        const response = await fetch('/api/applications');
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * GET /api/applications/:id
 * Fetch details of a single credit application.
 */
export const fetchApplicationDetails = async (id: string): Promise<ApiResponse<any>> => {
    try {
        const response = await fetch(`/api/applications/${id}`);
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * POST /api/applications
 * Create a new credit application.
 */
export const createApplication = async (payload: { companyName: string; industry: string; location: string; amount: number }): Promise<ApiResponse<any>> => {
    try {
        const response = await fetch('/api/applications', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * POST /api/applications/:id/analyze
 * Trigger AI document analysis and stress testing pipeline.
 */
export const startApplicationAnalysis = async (id: string, files: { name: string; size: string; type: string }[]): Promise<ApiResponse<any>> => {
    try {
        const response = await fetch(`/api/applications/${id}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ files })
        });
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * POST /api/applications/:id/decision
 * Submit credit decision parameters and custom covenants.
 */
export const submitCreditDecision = async (id: string, payload: {
    decision: 'approve' | 'reject' | 'review';
    decisionNotes: string;
    suggestedConditions?: string[];
    interestRate?: number;
    tenure?: number;
    processingFee?: number;
}): Promise<ApiResponse<any>> => {
    try {
        const response = await fetch(`/api/applications/${id}/decision`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * GET /api/audit-logs
 * Fetch audit log activity logs.
 */
export const fetchAuditLogs = async (): Promise<ApiResponse<any[]>> => {
    try {
        const response = await fetch('/api/audit-logs');
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * GET /api/notifications
 * Fetch system notifications list.
 */
export const fetchNotifications = async (): Promise<ApiResponse<any[]>> => {
    try {
        const response = await fetch('/api/notifications');
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

/**
 * POST /api/notifications/:id/read
 * Mark a notification as read.
 */
export const markNotificationAsRead = async (id: string): Promise<ApiResponse<any>> => {
    try {
        const response = await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
        return await response.json();
    } catch (err: any) {
        return { success: false, error: err.message };
    }
};

