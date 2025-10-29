import { useState } from 'react';
import { AlertTriangle, CheckCircle, Info, TrendingUp, Eye, EyeOff } from 'lucide-react';

export default function BiasResults({ results }) {
  const [showHighlights, setShowHighlights] = useState(true);

  if (!results) return null;

  const { text, spans, scores, summary } = results;

  // Create highlighted text with bias spans
  const createHighlightedText = () => {
    if (!showHighlights || !spans.length) {
      return <span className="whitespace-pre-wrap">{text}</span>;
    }

    // Sort spans by start position
    const sortedSpans = [...spans].sort((a, b) => a.start - b.start);
    
    let highlightedText = [];
    let lastIndex = 0;

    sortedSpans.forEach((span, index) => {
      // Add text before the span
      if (span.start > lastIndex) {
        highlightedText.push(
          <span key={`text-${index}`}>
            {text.slice(lastIndex, span.start)}
          </span>
        );
      }

      // Add the highlighted span
      const categoryColors = {
        'gender bias': 'bg-red-200 border-red-300',
        'personality bias': 'bg-yellow-200 border-yellow-300',
        'tone bias': 'bg-orange-200 border-orange-300',
        'age': 'bg-purple-200 border-purple-300',
        'ability': 'bg-blue-200 border-blue-300',
        'language': 'bg-green-200 border-green-300',
        'seniority': 'bg-indigo-200 border-indigo-300',
        'culture': 'bg-pink-200 border-pink-300',
        'default': 'bg-gray-200 border-gray-300'
      };

      const colorClass = categoryColors[span.category] || categoryColors.default;

      highlightedText.push(
        <span
          key={`span-${index}`}
          className={`px-1 py-0.5 rounded border ${colorClass} cursor-help`}
          title={`${span.category}: "${span.word}" → "${span.suggestion}"`}
        >
          {text.slice(span.start, span.end)}
        </span>
      );

      lastIndex = span.end;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      highlightedText.push(
        <span key="text-end">
          {text.slice(lastIndex)}
        </span>
      );
    }

    return <span className="whitespace-pre-wrap">{highlightedText}</span>;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (score >= 60) return <Info className="w-5 h-5 text-yellow-500" />;
    return <AlertTriangle className="w-5 h-5 text-red-500" />;
  };

  return (
    <div className="mt-6 space-y-6">
      {/* Overall Score Card */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Analysis Results</h3>
          <div className="flex items-center space-x-2">
            {getScoreIcon(scores.overall)}
            <span className={`text-2xl font-bold ${getScoreColor(scores.overall)}`}>
              {scores.overall}/100
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{summary.total_biased_terms}</div>
            <div className="text-sm text-gray-600">Biased Terms Found</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{Object.keys(scores.by_category).length}</div>
            <div className="text-sm text-gray-600">Categories Affected</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{text.split(' ').length}</div>
            <div className="text-sm text-gray-600">Total Words</div>
          </div>
        </div>

        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">Recommendation</h4>
          <p className="text-blue-800">{summary.recommendation}</p>
        </div>
      </div>

      {/* Category Scores */}
      {Object.keys(scores.by_category).length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Scores by Category</h3>
          <div className="space-y-3">
            {Object.entries(scores.by_category).map(([category, score]) => (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-4 h-4 text-gray-500" />
                  <span className="font-medium text-gray-900 capitalize">{category}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                  <span className={`font-semibold ${getScoreColor(score)}`}>
                    {score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Highlighted Text */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Analyzed Text</h3>
          <button
            onClick={() => setShowHighlights(!showHighlights)}
            className="flex items-center space-x-2 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md"
          >
            {showHighlights ? (
              <>
                <EyeOff className="w-4 h-4" />
                <span>Hide Highlights</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                <span>Show Highlights</span>
              </>
            )}
          </button>
        </div>
        
        <div className="p-4 bg-gray-50 rounded-lg border max-h-96 overflow-y-auto">
          <div className="text-gray-900 leading-relaxed">
            {createHighlightedText()}
          </div>
        </div>

        {showHighlights && spans.length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold text-gray-900 mb-2">Legend</h4>
            <div className="flex flex-wrap gap-2">
              {[...new Set(spans.map(span => span.category))].map(category => {
                const categoryColors = {
                  'gender bias': 'bg-red-200 border-red-300',
                  'personality bias': 'bg-yellow-200 border-yellow-300',
                  'tone bias': 'bg-orange-200 border-orange-300',
                  'age': 'bg-purple-200 border-purple-300',
                  'ability': 'bg-blue-200 border-blue-300',
                  'language': 'bg-green-200 border-green-300',
                  'seniority': 'bg-indigo-200 border-indigo-300',
                  'culture': 'bg-pink-200 border-pink-300',
                  'default': 'bg-gray-200 border-gray-300'
                };
                const colorClass = categoryColors[category] || categoryColors.default;
                
                return (
                  <span
                    key={category}
                    className={`px-2 py-1 rounded border text-sm ${colorClass} capitalize`}
                  >
                    {category}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Detailed Suggestions */}
      {spans.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Detailed Suggestions</h3>
          <div className="space-y-4">
            {spans.map((span, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="font-semibold text-red-600">"{span.word}"</span>
                    <span className="text-gray-600 mx-2">→</span>
                    <span className="font-semibold text-green-600">"{span.suggestion}"</span>
                  </div>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded capitalize">
                    {span.category}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  <strong>Context:</strong> "{span.context}"
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}