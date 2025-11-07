import React from 'react'

const Recommendations = ({ prediction }) => {
  const { recommendations, success_probability } = prediction

  const getPriorityIcon = (index) => {
    if (index === 0) return '🚀'
    if (index === 1) return '⭐'
    if (index === 2) return '💡'
    return '📝'
  }

  const getPriorityColor = (index) => {
    if (index === 0) return 'border-l-green-400 bg-green-400/10'
    if (index === 1) return 'border-l-yellow-400 bg-yellow-400/10'
    if (index === 2) return 'border-l-blue-400 bg-blue-400/10'
    return 'border-l-purple-400 bg-purple-400/10'
  }

  const getImpactLevel = (index) => {
    if (index === 0) return 'High Impact'
    if (index === 1) return 'Medium Impact'
    return 'Additional Improvement'
  }

  return (
    <div className="glass-effect rounded-2xl p-6 fade-in">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
          <i className="fas fa-lightbulb text-white text-xl"></i>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Recommendations to Improve Success</h2>
          <p className="text-white/70 text-sm">Prioritized action items for your campaign</p>
        </div>
      </div>

      {success_probability > 0.8 ? (
        <div className="text-center py-8">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-xl font-semibold text-white mb-2">Excellent Setup!</h3>
          <p className="text-white/70">
            Your campaign is well-positioned for success. Focus on marketing and engagement.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations.map((recommendation, index) => (
            <div 
              key={index}
              className={`p-5 rounded-xl border-2 ${getPriorityColor(index)} transition-all duration-300 hover:scale-[1.02] hover:shadow-xl backdrop-blur-md`}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg ${
                    index === 0 ? 'bg-gradient-to-br from-green-400 to-emerald-600' :
                    index === 1 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                    index === 2 ? 'bg-gradient-to-br from-blue-400 to-indigo-600' :
                    'bg-gradient-to-br from-purple-400 to-pink-600'
                  }`}>
                    {getPriorityIcon(index)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                      index === 0 ? 'bg-green-500 text-white' :
                      index === 1 ? 'bg-yellow-500 text-white' :
                      index === 2 ? 'bg-blue-500 text-white' :
                      'bg-purple-500 text-white'
                    }`}>
                      PRIORITY {index + 1}
                    </span>
                    <span className="text-white/70 text-xs font-semibold px-2 py-1 bg-white/10 rounded-full">
                      {getImpactLevel(index)}
                    </span>
                  </div>
                  <p className="text-white font-medium text-base leading-relaxed">{recommendation}</p>
                  <div className="flex items-center mt-3">
                    <div className="flex-1 bg-gray-700/30 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-2 rounded-full ${
                          index === 0 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                          index === 1 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                          'bg-gradient-to-r from-blue-400 to-indigo-500'
                        }`}
                        style={{ width: `${100 - (index * 25)}%` }}
                      ></div>
                    </div>
                    <span className="ml-3 text-white/60 text-xs font-bold">
                      {index === 0 ? '+++' : index === 1 ? '++' : '+'} Impact
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Success Tips */}
      <div className="mt-8 p-6 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 rounded-xl border-2 border-indigo-400/30 backdrop-blur-md shadow-lg">
        <div className="flex items-center mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mr-3 shadow-md">
            <i className="fas fa-graduation-cap text-white text-lg"></i>
          </div>
          <h4 className="text-white font-bold text-lg">Pro Tips for Success</h4>
        </div>
        <ul className="space-y-3">
          <li className="flex items-start p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 shadow-md">
              <i className="fas fa-video text-white"></i>
            </div>
            <span className="text-white/90 text-sm leading-relaxed"><strong className="text-white">Video Content:</strong> Campaigns with videos raise 85% more funds on average</span>
          </li>
          <li className="flex items-start p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 shadow-md">
              <i className="fas fa-image text-white"></i>
            </div>
            <span className="text-white/90 text-sm leading-relaxed"><strong className="text-white">Visual Assets:</strong> Include 5+ high-quality images to build trust with backers</span>
          </li>
          <li className="flex items-start p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 shadow-md">
              <i className="fas fa-calendar text-white"></i>
            </div>
            <span className="text-white/90 text-sm leading-relaxed"><strong className="text-white">Launch Timing:</strong> Tuesday launches historically get the best campaign visibility</span>
          </li>
          <li className="flex items-start p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
            <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 shadow-md">
              <i className="fas fa-users text-white"></i>
            </div>
            <span className="text-white/90 text-sm leading-relaxed"><strong className="text-white">Pre-Launch:</strong> Build an email list - 30% of funding comes from pre-launch audience</span>
          </li>
        </ul>
      </div>

      {/* Action Plan */}
      {success_probability <= 0.8 && (
        <div className="mt-6 p-5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border-2 border-blue-400/40 backdrop-blur-md shadow-lg">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center mr-3 shadow-md">
              <i className="fas fa-rocket text-white text-lg"></i>
            </div>
            <h4 className="text-white font-bold text-lg">Quick Action Plan</h4>
          </div>
          <ol className="space-y-3">
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 shadow-md">1</span>
              <span className="text-white/90 text-sm leading-relaxed pt-0.5">Implement the top 2 recommendations immediately</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 shadow-md">2</span>
              <span className="text-white/90 text-sm leading-relaxed pt-0.5">Review your campaign description and visuals</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 shadow-md">3</span>
              <span className="text-white/90 text-sm leading-relaxed pt-0.5">Plan your social media promotion strategy</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-7 h-7 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm mr-3 shadow-md">4</span>
              <span className="text-white/90 text-sm leading-relaxed pt-0.5">Prepare regular updates for your backers</span>
            </li>
          </ol>
        </div>
      )}
    </div>
  )
}

export default Recommendations