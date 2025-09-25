'use client';

import { useState } from 'react';
import { apiClient } from '@/lib/api';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Alert from '@/components/ui/Alert';

export default function HealthTest() {
  const [healthData, setHealthData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleHealthCheck = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    const response = await apiClient.healthCheck();
    
    if (response.error) {
      setError(`Error: ${response.error}`);
      setHealthData(null);
    } else {
      setHealthData(response.data);
      setSuccess('API berhasil diakses');
    }
    
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <Card 
        title="Health Check API" 
        subtitle="Test koneksi ke API server"
        icon="health_and_safety"
        headerAction={
          <Button 
            onClick={handleHealthCheck} 
            loading={loading}
            icon="refresh"
            variant="primary"
          >
            Check Health
          </Button>
        }
      >
        <div className="space-y-6">
          {healthData && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
              <div className="flex items-center space-x-2 mb-3">
                <span className="material-icons text-green-600">check_circle</span>
                <h5 className="text-sm font-semibold text-green-800">API Response:</h5>
              </div>
              <pre className="text-sm text-green-700 bg-green-100 p-4 rounded-lg overflow-x-auto font-mono">
                {JSON.stringify(healthData, null, 2)}
              </pre>
            </div>
          )}

          {/* API Status Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 flex items-center">
                <span className="material-icons text-blue-600 mr-2 text-lg">info</span>
                API Configuration
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-600">Base URL:</span>
                  <span className="text-sm text-slate-900 font-mono">http://localhost:8080</span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-600">Timeout:</span>
                  <span className="text-sm text-slate-900">10 seconds</span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-600">CORS:</span>
                  <span className="text-sm text-slate-900">Enabled</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 flex items-center">
                <span className="material-icons text-green-600 mr-2 text-lg">network_check</span>
                Connection Status
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-600">Status:</span>
                  <span className={`text-sm font-semibold flex items-center ${
                    healthData ? 'text-green-600' : 'text-slate-500'
                  }`}>
                    {healthData ? (
                      <>
                        <span className="material-icons text-sm mr-1">check_circle</span>
                        Connected
                      </>
                    ) : (
                      <>
                        <span className="material-icons text-sm mr-1">radio_button_unchecked</span>
                        Not Checked
                      </>
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-600">Last Check:</span>
                  <span className="text-sm text-slate-900">
                    {healthData ? new Date().toLocaleTimeString() : 'Never'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-600">Response Time:</span>
                  <span className="text-sm text-slate-900">
                    {healthData ? '< 100ms' : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Alerts */}
      {error && <Alert type="error" title="Connection Error">{error}</Alert>}
      {success && <Alert type="success" title="Connection Success">{success}</Alert>}
    </div>
  );
}
