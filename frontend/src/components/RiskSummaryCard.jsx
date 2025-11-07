import React from 'react'

const RiskSummaryCard = ({ prediction }) => {
  const { success_probability, risk_level, risk_color, model_scores } = prediction

  const getRiskColorClass = (color) => {
    switch (color) {
      case 'green': return 'risk-low'
      case 'orange': return 'risk-medium'
      case 'red': return 'risk-high'
      default: return 'risk-medium'
    }
  }

  const getRiskIcon = (level) => {
    switch (level) {
      case 'Low': return '✅'
      case 'Medium': return '⚠️'
      case 'High': return '🚨'
      default: return '❓'
    }
  }

  const getGaugeRotation = (probability) => {
    return (probability * 180) / 100
  }

  return (
    <div className="glass-effect rounded-2xl p-6 mb-6 fade-in">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
          <i className="fas fa-shield-alt text-white text-xl"></i>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Risk Assessment Summary</h2>
          <p className="text-white/70 text-sm">AI-powered success prediction analysis</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Circular Gauge */}
        <div className="flex justify-center">
          <div className="relative">
            <div className={`gauge rounded-full ${getRiskColorClass(risk_color)} p-6 shadow-2xl border-4 border-white/30`}>
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-full p-10 text-center shadow-inner">
                <div className="text-5xl font-extrabold text-white mb-3 drop-shadow-lg">
                  {Math.round(success_probability * 100)}%
                </div>
                <div className="text-xs text-white/60 mb-2 font-medium">Success Rate</div>
                <div className={`text-base font-bold px-4 py-2 rounded-full inline-block ${
                  risk_color === 'green' ? 'bg-green-500/20 text-green-300 border-2 border-green-400' :
                  risk_color === 'orange' ? 'bg-yellow-500/20 text-yellow-300 border-2 border-yellow-400' : 
                  'bg-red-500/20 text-red-300 border-2 border-red-400'
                }`}>
                  {getRiskIcon(risk_level)} {risk_level} Risk
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Success Probability Breakdown */}
        <div className="lg:col-span-2">
          <div className="flex items-center mb-5">
            <i className="fas fa-brain text-purple-400 text-xl mr-2"></i>
            <h3 className="text-xl font-bold text-white">Model Consensus</h3>
          </div>
          
          <div className="space-y-4">
            {Object.entries(model_scores).map(([model, score]) => (
              <div key={model} className="bg-white/10 backdrop-blur-md rounded-xl p-4 hover:bg-white/15 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold capitalize flex items-center">
                    <i className="fas fa-microchip text-blue-400 mr-2"></i>
                    {model.replace('_', ' ')}
                  </span>
                  <span className={`text-white font-bold text-lg px-3 py-1 rounded-full ${
                    score > 0.7 ? 'bg-green-500/30' :
                    score > 0.4 ? 'bg-yellow-500/30' : 'bg-red-500/30'
                  }`}>
                    {Math.round(score * 100)}%
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-gray-700/50 rounded-full h-4 overflow-hidden shadow-inner">
                    <div 
                      className={`h-4 rounded-full transition-all duration-500 ${
                        score > 0.7 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                        score > 0.4 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : 
                        'bg-gradient-to-r from-red-400 to-red-600'
                      } shadow-lg relative`}
                      style={{ width: `${score * 100}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-400/30 backdrop-blur-sm shadow-lg">
              <i className="fas fa-percentage text-blue-300 text-2xl mb-2"></i>
              <div className="text-3xl font-bold text-white mb-1">
                {Math.round(success_probability * 100)}%
              </div>
              <div className="text-white/80 text-sm font-medium">Success Chance</div>
            </div>
            <div className={`text-center p-4 rounded-xl border backdrop-blur-sm shadow-lg ${
              risk_color === 'green' ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/30' :
              risk_color === 'orange' ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-400/30' :
              'bg-gradient-to-br from-red-500/20 to-pink-500/20 border-red-400/30'
            }`}>
              <div className="text-3xl mb-2">{getRiskIcon(risk_level)}</div>
              <div className="text-2xl font-bold text-white mb-1">
                {risk_level}
              </div>
              <div className="text-white/80 text-sm font-medium">Risk Level</div>
            </div>
          </div>
        </div>
      </div>

      {/* Confidence Message */}
      <div className={`mt-6 p-5 rounded-xl border-2 backdrop-blur-md shadow-lg ${
        success_probability > 0.7 ? 'bg-green-500/10 border-green-400/50' :
        success_probability > 0.4 ? 'bg-yellow-500/10 border-yellow-400/50' :
        'bg-red-500/10 border-red-400/50'
      }`}>
        <div className="flex items-start">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 shadow-md ${
            success_probability > 0.7 ? 'bg-green-500' :
            success_probability > 0.4 ? 'bg-yellow-500' :
            'bg-red-500'
          }`}>
            <i className="fas fa-lightbulb text-white text-xl"></i>
          </div>
          <div className="flex-1">
            <p className="text-white font-bold text-lg mb-2 flex items-center">
              <i className="fas fa-robot mr-2"></i>
              AI Insight
            </p>
            <p className="text-white/90 text-sm leading-relaxed">
              {success_probability > 0.7 
                ? "🎉 Excellent! This campaign shows strong potential for success based on historical data and current parameters."
                : success_probability > 0.4
                ? "⚠️ Moderate potential. This campaign has reasonable chances, but consider implementing the recommendations below to improve success rate."
                : "🚨 Attention needed! This campaign faces significant challenges. Carefully review and implement the recommendations to increase your chances."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RiskSummaryCard