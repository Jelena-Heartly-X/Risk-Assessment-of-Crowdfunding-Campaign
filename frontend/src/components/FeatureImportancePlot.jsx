import React from 'react'
import RadarChart from './RadarChart'

const FeatureImportancePlot = ({ prediction, showRadar = true }) => {
  const { feature_importance } = prediction

  // Convert feature importance to array and sort
  const features = Object.entries(feature_importance)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8) // Top 8 features

  const maxImportance = Math.max(...features.map(([, importance]) => importance))

  const formatFeatureName = (name) => {
    return name
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase())
      .replace('Te', '')
  }

  return (
    <div className="glass-effect rounded-2xl p-6 mb-6 fade-in">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
          <i className="fas fa-chart-bar text-white"></i>
        </div>
        <h2 className="text-2xl font-bold text-white">Key Influencing Factors</h2>
      </div>
      
      <div className="space-y-4">
        {features.map(([feature, importance], index) => (
          <div key={feature} className="bg-white/10 backdrop-blur-md rounded-lg p-3 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center flex-1">
                <span className="w-6 h-6 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 shadow-lg">
                  {index + 1}
                </span>
                <span className="text-white font-semibold text-sm flex-1">
                  {formatFeatureName(feature)}
                </span>
              </div>
              <span className="text-white font-bold text-base ml-4 bg-gradient-to-r from-purple-500 to-indigo-600 px-3 py-1 rounded-full shadow-md">
                {Math.round(importance * 100)}%
              </span>
            </div>
            <div className="flex-1">
              <div className="bg-gray-700/50 rounded-full h-4 overflow-hidden shadow-inner">
                <div 
                  className="h-4 rounded-full bg-gradient-to-r from-purple-400 via-indigo-500 to-blue-500 shadow-lg transition-all duration-500 relative"
                  style={{ width: `${(importance / maxImportance) * 100}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showRadar && (
        <>
          {/* Interactive Radar Chart */}
          <div className="mt-8 p-6 bg-white rounded-xl border-2 border-purple-200 shadow-lg">
            <div className="flex items-center justify-center mb-4">
              <i className="fas fa-radar text-purple-600 text-xl mr-2"></i>
              <h3 className="text-gray-800 font-bold text-lg">Feature Impact Radar</h3>
            </div>
            <div className="h-80 radar-chart-container">
              <RadarChart featureImportance={feature_importance} />
            </div>
            <p className="text-gray-600 text-sm text-center mt-4 font-medium">
              📊 Visual representation of how different factors influence the prediction
            </p>
          </div>

          {/* Interpretation Guide */}
          <div className="mt-6 p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 shadow-sm">
            <div className="flex items-center mb-3">
              <i className="fas fa-lightbulb text-yellow-500 text-xl mr-2"></i>
              <h4 className="text-gray-800 font-bold text-base">How to interpret:</h4>
            </div>
            <ul className="text-gray-700 text-sm space-y-2 ml-7">
              <li className="flex items-start">
                <i className="fas fa-check-circle text-green-500 mr-2 mt-0.5"></i>
                <span>Higher percentages indicate stronger influence on the prediction</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-green-500 mr-2 mt-0.5"></i>
                <span>Top factors are the main drivers of success/failure</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check-circle text-green-500 mr-2 mt-0.5"></i>
                <span>Focus on optimizing high-impact factors first</span>
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  )
}

export default FeatureImportancePlot