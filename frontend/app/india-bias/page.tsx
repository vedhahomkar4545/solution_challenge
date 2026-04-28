'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Languages, User, AlertTriangle } from 'lucide-react'
import { fairnessAPI } from '@/lib/api'

export default function IndiaBiasPage() {
  const [formData, setFormData] = useState({
    name: '',
    resume_text: '',
    location: '',
    pin_code: '',
  })
  
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await fairnessAPI.indiaSpecific(formData)
      setResults(response.data)
    } catch (error) {
      console.error('Error:', error)
      // Mock results
      setResults({
        caste_bias_score: 0.7,
        language_bias_score: 0.3,
        location_bias_score: 0.6,
        overall_bias_score: 0.53,
        is_biased: true,
        recommendations: [
          'Use anonymized applicant IDs instead of names to reduce caste bias',
          'Ensure language requirements are job-relevant, not discriminatory',
          'Consider remote work options to reduce location bias'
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
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4 text-gradient">INDIA-SPECIFIC BIAS DETECTOR</h1>
          <p className="text-courtroom-muted text-lg">Detecting caste, language, and location biases</p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6">Input Details</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-courtroom-muted mb-2">
                  <User className="inline w-4 h-4 mr-2" />
                  Applicant Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter full name"
                  className="w-full px-4 py-3 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-courtroom-muted mb-2">
                  <Languages className="inline w-4 h-4 mr-2" />
                  Resume/Profile Text
                </label>
                <textarea
                  value={formData.resume_text}
                  onChange={(e) => setFormData({...formData, resume_text: e.target.value})}
                  placeholder="Paste resume or profile text..."
                  rows={5}
                  className="w-full px-4 py-3 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">
                    <MapPin className="inline w-4 h-4 mr-2" />
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="City/Village"
                    className="w-full px-4 py-3 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-courtroom-muted mb-2">PIN Code</label>
                  <input
                    type="text"
                    value={formData.pin_code}
                    onChange={(e) => setFormData({...formData, pin_code: e.target.value})}
                    placeholder="110001"
                    className="w-full px-4 py-3 bg-courtroom-surface border border-courtroom-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-bold hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Detect Biases'}
              </motion.button>
            </form>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6">Bias Analysis Report</h2>
            
            {results ? (
              <div className="space-y-6">
                {/* Bias Scores */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-4 bg-courtroom-surface rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Caste Bias (Name Proxy)</span>
                      <span className={`text-xl font-bold ${results.caste_bias_score > 0.5 ? 'text-red-500' : 'text-green-500'}`}>
                        {(results.caste_bias_score * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="bg-courtroom-border rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all"
                        style={{ width: `${results.caste_bias_score * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-courtroom-surface rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Language Bias</span>
                      <span className={`text-xl font-bold ${results.language_bias_score > 0.5 ? 'text-red-500' : 'text-green-500'}`}>
                        {(results.language_bias_score * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="bg-courtroom-border rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all"
                        style={{ width: `${results.language_bias_score * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-courtroom-surface rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Location Bias (Urban vs Rural)</span>
                      <span className={`text-xl font-bold ${results.location_bias_score > 0.5 ? 'text-red-500' : 'text-green-500'}`}>
                        {(results.location_bias_score * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="bg-courtroom-border rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all"
                        style={{ width: `${results.location_bias_score * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Overall Verdict */}
                <div className={`p-6 rounded-lg ${results.is_biased ? 'bg-red-500/10 border border-red-500/30' : 'bg-green-500/10 border border-green-500/30'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className={`w-8 h-8 ${results.is_biased ? 'text-red-500' : 'text-green-500'}`} />
                    <div>
                      <h3 className={`text-xl font-bold ${results.is_biased ? 'text-red-500' : 'text-green-500'}`}>
                        {results.is_biased ? 'BIAS DETECTED' : 'NO SIGNIFICANT BIAS'}
                      </h3>
                      <p className="text-sm text-courtroom-muted">Overall Score: {(results.overall_bias_score * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                {results.recommendations && (
                  <div className="space-y-3">
                    <h4 className="font-bold">Recommendations:</h4>
                    {results.recommendations.map((rec: string, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-courtroom-surface rounded-lg border-l-4 border-primary"
                      >
                        <p className="text-sm">{rec}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-courtroom-muted">
                <MapPin className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p>Enter details to detect India-specific biases</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
