import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Code, FileText, Upload, CheckCircle } from "lucide-react";

export default function APIDocs() {
  const [activeTab, setActiveTab] = useState('overview');

  const codeExamples = {
    textAnalysis: `// Analyze text for bias
const response = await fetch('http://localhost:8000/api/analyze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: "The manager should be aggressive in his approach",
    language: "en"
  })
});

const result = await response.json();
console.log(result);`,

    fileUpload: `// Analyze file for bias
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('language', 'en');

const response = await fetch('http://localhost:8000/api/analyze', {
  method: 'POST',
  body: formData
});

const result = await response.json();
console.log(result);`,

    response: `{
  "text": "The manager should be aggressive in his approach",
  "spans": [
    {
      "word": "manager",
      "start": 4,
      "end": 11,
      "context": "The manager should be aggr",
      "category": "gender bias",
      "suggestion": "team lead"
    },
    {
      "word": "aggressive",
      "start": 21,
      "end": 31,
      "context": "should be aggressive in his",
      "category": "tone bias",
      "suggestion": "assertive"
    }
  ],
  "scores": {
    "overall": 80,
    "by_category": {
      "gender bias": 85,
      "tone bias": 70
    },
    "total_biased_terms": 2
  },
  "summary": {
    "total_biased_terms": 2,
    "recommendation": "Some bias indicators found. Consider revising wording."
  }
}`
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-3xl font-bold text-gray-900">API Documentation</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <nav className="bg-white rounded-lg shadow-sm p-4 sticky top-8">
              <h3 className="font-semibold text-gray-900 mb-4">Contents</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`w-full text-left px-3 py-2 rounded text-sm ${
                      activeTab === 'overview'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Overview
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('endpoints')}
                    className={`w-full text-left px-3 py-2 rounded text-sm ${
                      activeTab === 'endpoints'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Endpoints
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('examples')}
                    className={`w-full text-left px-3 py-2 rounded text-sm ${
                      activeTab === 'examples'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Examples
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('response')}
                    className={`w-full text-left px-3 py-2 rounded text-sm ${
                      activeTab === 'response'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Response Format
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-8">
              {activeTab === 'overview' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">API Overview</h2>
                  <div className="prose max-w-none">
                    <p className="text-gray-600 mb-6">
                      The BiasBuster API provides powerful bias detection capabilities for text analysis. 
                      It can identify various types of bias including gender, age, ability, and cultural bias, 
                      and provides suggestions for more inclusive language.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Base URL</h3>
                        <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                          http://localhost:8000/api
                        </code>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Content Type</h3>
                        <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                          application/json
                        </code>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Supported Features</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start space-x-3">
                        <FileText className="w-5 h-5 text-blue-500 mt-1" />
                        <div>
                          <h4 className="font-medium text-gray-900">Text Analysis</h4>
                          <p className="text-sm text-gray-600">Direct text input for bias detection</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Upload className="w-5 h-5 text-green-500 mt-1" />
                        <div>
                          <h4 className="font-medium text-gray-900">File Upload</h4>
                          <p className="text-sm text-gray-600">PDF, DOC, DOCX, and TXT files</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'endpoints' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">API Endpoints</h2>
                  
                  <div className="space-y-8">
                    <div className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">GET</span>
                        <code className="text-lg font-mono">/health</code>
                      </div>
                      <p className="text-gray-600 mb-4">Check API health status</p>
                      <div className="bg-gray-50 p-4 rounded">
                        <h4 className="font-medium mb-2">Response:</h4>
                        <pre className="text-sm"><code>{"{\n  \"status\": \"ok\"\n}"}</code></pre>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-medium">POST</span>
                        <code className="text-lg font-mono">/analyze</code>
                      </div>
                      <p className="text-gray-600 mb-4">Analyze text or file for bias detection</p>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Parameters:</h4>
                          <div className="overflow-x-auto">
                            <table className="min-w-full border border-gray-200 rounded">
                              <thead className="bg-gray-50">
                                <tr>
                                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Parameter</th>
                                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Type</th>
                                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Required</th>
                                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Description</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                <tr>
                                  <td className="px-4 py-2 text-sm font-mono">text</td>
                                  <td className="px-4 py-2 text-sm">string</td>
                                  <td className="px-4 py-2 text-sm">Optional*</td>
                                  <td className="px-4 py-2 text-sm">Text content to analyze</td>
                                </tr>
                                <tr>
                                  <td className="px-4 py-2 text-sm font-mono">file</td>
                                  <td className="px-4 py-2 text-sm">file</td>
                                  <td className="px-4 py-2 text-sm">Optional*</td>
                                  <td className="px-4 py-2 text-sm">File to analyze (PDF, DOC, DOCX, TXT)</td>
                                </tr>
                                <tr>
                                  <td className="px-4 py-2 text-sm font-mono">language</td>
                                  <td className="px-4 py-2 text-sm">string</td>
                                  <td className="px-4 py-2 text-sm">Optional</td>
                                  <td className="px-4 py-2 text-sm">Language code (default: "en")</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <p className="text-sm text-gray-500 mt-2">* Either text or file is required</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'examples' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Code Examples</h2>
                  
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <FileText className="w-5 h-5 mr-2" />
                        Text Analysis
                      </h3>
                      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-green-400 text-sm">
                          <code>{codeExamples.textAnalysis}</code>
                        </pre>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Upload className="w-5 h-5 mr-2" />
                        File Upload
                      </h3>
                      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-green-400 text-sm">
                          <code>{codeExamples.fileUpload}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'response' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Response Format</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Success Response</h3>
                      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-green-400 text-sm">
                          <code>{codeExamples.response}</code>
                        </pre>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Response Fields</h3>
                      <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-200 rounded">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Field</th>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Type</th>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-900">Description</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            <tr>
                              <td className="px-4 py-2 text-sm font-mono">text</td>
                              <td className="px-4 py-2 text-sm">string</td>
                              <td className="px-4 py-2 text-sm">Original analyzed text</td>
                            </tr>
                            <tr>
                              <td className="px-4 py-2 text-sm font-mono">spans</td>
                              <td className="px-4 py-2 text-sm">array</td>
                              <td className="px-4 py-2 text-sm">Array of detected bias spans with positions and suggestions</td>
                            </tr>
                            <tr>
                              <td className="px-4 py-2 text-sm font-mono">scores</td>
                              <td className="px-4 py-2 text-sm">object</td>
                              <td className="px-4 py-2 text-sm">Overall and category-specific bias scores (0-100)</td>
                            </tr>
                            <tr>
                              <td className="px-4 py-2 text-sm font-mono">summary</td>
                              <td className="px-4 py-2 text-sm">object</td>
                              <td className="px-4 py-2 text-sm">Summary with total biased terms and recommendations</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Error Response</h3>
                      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-red-400 text-sm">
                          <code>{`{
  "detail": "Provide text or file to analyze."
}`}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
