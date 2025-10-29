import { useState } from 'react';
import { Shield, FileText, Upload, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import BiasAnalyzer from './BiasAnalyzer';

export default function LandingPage() {
  const [showAnalyzer, setShowAnalyzer] = useState(false);

  if (showAnalyzer) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-4 flex items-center justify-between">
              <button
                onClick={() => setShowAnalyzer(false)}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
              >
                <Shield className="w-6 h-6" />
                <span className="text-xl font-bold">BiasBuster</span>
              </button>
              <div className="text-sm text-gray-600">
                AI-Powered Bias Detection
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BiasAnalyzer />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="flex items-center space-x-3">
                <Shield className="w-12 h-12 text-blue-600" />
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                  BiasBuster
                </h1>
              </div>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              AI-powered bias detection tool that helps you create more inclusive content 
              and communications with real-time analysis and suggestions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowAnalyzer(true)}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2 text-lg font-semibold"
              >
                <span>Start Analyzing</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#features"
                className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:bg-white transition-colors flex items-center justify-center space-x-2 text-lg font-semibold"
              >
                <span>Learn More</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to identify and eliminate bias from your content
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Text Analysis
              </h3>
              <p className="text-gray-600">
                Paste your text directly for instant bias detection and analysis with detailed insights.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                File Upload
              </h3>
              <p className="text-gray-600">
                Support for multiple file formats including PDF, Word documents, and plain text files.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Detailed Reports
              </h3>
              <p className="text-gray-600">
                Get comprehensive analysis with scores, categories, and actionable suggestions for improvement.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose BiasBuster?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Real-time Detection</h3>
                    <p className="text-gray-600">Instantly identify biased language as you type or upload content.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Inclusive Suggestions</h3>
                    <p className="text-gray-600">Get specific recommendations for more inclusive language alternatives.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Multiple Categories</h3>
                    <p className="text-gray-600">Detect various types of bias including gender, age, ability, and cultural bias.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Easy Integration</h3>
                    <p className="text-gray-600">Simple API for integrating bias detection into your existing workflows.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Sample Analysis
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded">
                  <span className="text-red-600 font-medium">Detected:</span>
                  <span className="ml-2">"aggressive" → "assertive"</span>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                  <span className="text-yellow-600 font-medium">Detected:</span>
                  <span className="ml-2">"chairman" → "chairperson"</span>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <span className="text-green-600 font-medium">Score:</span>
                  <span className="ml-2">85/100 - Good inclusivity</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Create More Inclusive Content?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start using BiasBuster today and make your communications more inclusive and welcoming for everyone.
          </p>
          <button
            onClick={() => setShowAnalyzer(true)}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 text-lg font-semibold mx-auto"
          >
            <span>Get Started Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}