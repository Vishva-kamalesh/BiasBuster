import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Activity, AlertCircle, CheckCircle } from "lucide-react";
import BiasAnalyzer from "../components/BiasAnalyzer";
import { api } from "../utils/api";

export default function Dashboard() {
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    try {
      await api.health();
      setApiStatus('healthy');
    } catch (error) {
      setApiStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">BiasBuster Dashboard</h1>
                <p className="mt-2 text-gray-600">
                  AI-powered bias detection and inclusive language suggestions
                </p>
              </div>
              <div className="flex items-center space-x-4">
                {/* API Status Indicator */}
                <div className="flex items-center space-x-2">
                  {apiStatus === 'checking' && (
                    <>
                      <Activity className="w-4 h-4 text-yellow-500 animate-pulse" />
                      <span className="text-sm text-yellow-600">Checking API...</span>
                    </>
                  )}
                  {apiStatus === 'healthy' && (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-600">API Online</span>
                    </>
                  )}
                  {apiStatus === 'error' && (
                    <>
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-600">API Offline</span>
                    </>
                  )}
                </div>
                <Link
                  to="/api-docs"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm"
                >
                  API Docs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {apiStatus === 'error' && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
              <div>
                <h3 className="text-red-800 font-medium">API Connection Error</h3>
                <p className="text-red-700 text-sm mt-1">
                  Unable to connect to the backend API. Please ensure the backend server is running on http://localhost:8000
                </p>
                <button
                  onClick={checkApiHealth}
                  className="mt-2 text-sm text-red-600 hover:text-red-700 underline"
                >
                  Retry Connection
                </button>
              </div>
            </div>
          </div>
        )}

        <BiasAnalyzer />
      </div>
    </div>
  );
}
