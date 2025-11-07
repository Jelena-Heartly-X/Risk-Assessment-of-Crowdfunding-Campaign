import React from 'react'
import RiskSummaryCard from './RiskSummaryCard'
import FeatureImportancePlot from './FeatureImportancePlot'
import Recommendations from './Recommendations'
import ComparisonCharts from './ComparisonCharts'
import RadarChart from './RadarChart'

const ResultsDashboard = ({ prediction, campaignData }) => {
  return (
    <div className="space-y-6">
      {/* Risk Summary */}
      <RiskSummaryCard prediction={prediction} />
      
      {/* Two Column Layout - Better Space Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Feature Importance (bars only) */}
        <div>
          <FeatureImportancePlot prediction={prediction} showRadar={false} />
        </div>
        
        {/* Right Column - Recommendations */}
        <div>
          <Recommendations prediction={prediction} />
        </div>
      </div>

      {/* Full Width Radar Chart */}
      <div className="mt-6">
        <div className="glass-effect rounded-2xl p-8">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
              <i className="fas fa-chart-area text-white text-xl"></i>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white">Feature Impact Radar</h3>
              <p className="text-white/80 text-sm">Visual representation of factors influencing your campaign</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-8 border-2 border-purple-200 shadow-lg">
            <div style={{ height: '500px', width: '100%' }}>
              <RadarChart featureImportance={prediction.feature_importance} />
            </div>
          </div>
        </div>
      </div>

      {/* Key Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div>
          <div className="glass-effect rounded-2xl p-6">
            <div className="flex items-center mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mr-3 shadow-md">
                <i className="fas fa-info-circle text-white text-lg"></i>
              </div>
              <h2 className="text-2xl font-bold text-white">Key Insights</h2>
            </div>
            <div className="space-y-3">
              {prediction.explanations && prediction.explanations.map((explanation, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-3 p-4 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/15 transition-all duration-300 border border-white/10"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md ${
                    explanation.includes('increases') || explanation.includes('risk') ? 'bg-red-500' :
                    explanation.includes('improves') || explanation.includes('boosts') || explanation.includes('success') ? 'bg-green-500' :
                    'bg-blue-500'
                  }`}>
                    <i className={`fas ${
                      explanation.includes('increases') || explanation.includes('risk') ? 'fa-arrow-up' :
                      explanation.includes('improves') || explanation.includes('boosts') || explanation.includes('success') ? 'fa-arrow-up' :
                      'fa-info-circle'
                    } text-white`}></i>
                  </div>
                  <span className="text-white font-medium text-sm leading-relaxed flex-1">{explanation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          {/* Placeholder for future content or additional insights */}
        </div>
      </div>

      {/* Scenario Comparison */}
      <ComparisonCharts 
        prediction={prediction}
        originalCampaignData={campaignData}
        onNewAnalysis={() => window.location.reload()}
      />

      {/* Call to Action */}
      <div className="glass-effect rounded-2xl p-8 text-center fade-in">
        <div className="flex items-center justify-center mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
            <i className="fas fa-rocket text-white text-2xl"></i>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Ready to optimize your campaign?</h3>
        <p className="text-white/90 mb-6 text-lg max-w-2xl mx-auto">
          Use these insights to refine your strategy and maximize your chances of success.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center">
            <i className="fas fa-download mr-2 text-lg"></i>
            Export Report
          </button>
          <button 
            onClick={() => window.location.reload()}
            className="bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center"
          >
            <i className="fas fa-redo mr-2 text-lg"></i>
            New Analysis
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResultsDashboard