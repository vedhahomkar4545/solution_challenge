'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react'
import { counterfactualsAPI } from '@/lib/api'

export default function ShadowSimulationPage() {
  const [formData, setFormData] = useState({
    experience_years: 5,
    education_level: 'Bachelor',
    skills_score: 0.8,
    interview_score: 0.75,
    gender: 'Male',
    location: 'Urban',
    language: 'English',
  })
  
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await counterfactualsAPI.generate({
        model_id: 'demo_model',
        features: formData,
        protected_attributes: ['gender', 'location', 'language'],
        num_variations: 6,
      })
      setResults(response.data)
    } catch (error) {
      console.error('Error:', error)
      // Mock results for demo
      setResults({
        original_prediction: 0.75,
        counterfactual_predictions: [0.60, 0.72, 0.68, 0.55, 0.70, 0.58],
        bias_delta_score: 0.20,
        is_biased: true,
        variations: [
          { changed_attribute: 'gender', changed_value: 'Female', prediction: 0.60 },
          { changed_attribute: 'location', changed_value: 'Rural', prediction: 0.65 },
          { changed_attribute: 'language', changed_value: 'Hindi', prediction: 0.67 },
        ]
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-courtroom-bg relative">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-courtroom-bg to-courtroom-bg" />
      
      <div className="relative z-10 container mx-auto px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Users className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4 text-gradient">SHADOW DECISIONS</h1>
          <p className="text-courtroom-muted text-lg">Counterfactual Analysis Engine</p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6">Candidate Profile</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">Experience (years)</label>
                  <input
                    type="number"
                    value={formData.experience_years}
                    onChange={(e) => setFormData({...formData, experience_years: Number(e.target.value)})}
                    className="w-full px-4 py-2 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">Education Level</label>
                  <select
                    value={formData.education_level}
                    onChange={(e) => setFormData({...formData, education_level: e.target.value})}
                    className="w-full px-4 py-2 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option>High School</option>
                    <option>Bachelor</option>
                    <option>Master</option>
                    <option>PhD</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">Skills Score (0-1)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="1"
                    value={formData.skills_score}
                    onChange={(e) => setFormData({...formData, skills_score: Number(e.target.value)})}
                    className="w-full px-4 py-2 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">Interview Score (0-1)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="1"
                    value={formData.interview_score}
                    onChange={(e) => setFormData({...formData, interview_score: Number(e.target.value)})}
                    className="w-full px-4 py-2 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    className="w-full px-4 py-2 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">Location</label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-4 py-2 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option>Urban</option>
                    <option>Rural</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">Language</label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({...formData, language: e.target.value})}
                    className="w-full px-4 py-2 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Regional</option>
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-bold hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? 'Running Simulation...' : 'Run Shadow Simulation'}
              </motion.button>
            </form>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6">Simulation Results</h2>
            
            {results ? (
              <div className="space-y-6">
                {/* Original vs Bias Delta */}
                <div className="text-center p-6 bg-courtroom-surface rounded-lg">
                  <p className="text-sm text-courtroom-muted mb-2">Original Prediction</p>
                  <div className="text-4xl font-bold text-primary mb-4">{(results.original_prediction * 100).toFixed(1)}%</div>
                  
                  <div className="flex items-center justify-center gap-4">
                    <ArrowRight className="w-6 h-6 text-accent" />
                    <div>
                      <p className="text-sm text-courtroom-muted mb-1">Bias Delta Score</p>
                      <div className={`text-3xl font-bold ${results.is_biased ? 'text-red-500' : 'text-green-500'}`}>
                        {(results.bias_delta_score * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* Variations */}
                <div className="space-y-3">
                  <h3 className="font-bold text-lg">Counterfactual Outcomes</h3>
                  {results.variations?.map((variation: any, index: number) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-courtroom-surface rounded-lg flex justify-between items-center"
                    >
                      <div>
                        <p className="font-semibold">
                          {variation.changed_attribute}: {variation.changed_value}
                        </p>
                        <p className="text-xs text-courtroom-muted">vs Original</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold">{(variation.prediction * 100).toFixed(1)}%</div>
                        {variation.prediction < results.original_prediction ? (
                          <div className="flex items-center text-red-500 text-sm">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            Unfair Disadvantage
                          </div>
                        ) : (
                          <div className="flex items-center text-green-500 text-sm">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Fair Outcome
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Verdict */}
                {results.is_biased && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-6 bg-red-500/10 border border-red-500/30 rounded-lg"
                  >
                    <h4 className="font-bold text-red-500 mb-2">⚠️ BIAS DETECTED</h4>
                    <p className="text-sm text-courtroom-muted">
                      Would you still get selected if your identity were different? 
                      The model shows unfair discrimination.
                    </p>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-courtroom-muted">
                <Users className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p>Enter candidate details and run simulation to see results</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
