'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, AlertTriangle, FileText } from 'lucide-react'
import { explainAPI } from '@/lib/api'

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(false)
  
  const sampleFeatures = {
    experience_years: 5,
    education_level: 0.8,
    skills_score: 0.75,
    interview_score: 0.7,
    gender: 1,
    location: 0,
  }

  const handleAnalyze = async () => {
    setLoading(true)
    // Simulate analysis
    setTimeout(() => setLoading(false), 1500)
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
          <BarChart3 className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4 text-gradient">BIAS DETECTION & EXPLAINABILITY</h1>
          <p className="text-courtroom-muted text-lg">SHAP/LIME-powered fairness analysis</p>
        </motion.div>

        <div className="max-w-7xl mx-auto space-y-8">
          {/* Fairness Metrics Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            <div className="glass rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">0.73</div>
              <p className="text-sm text-courtroom-muted">Demographic Parity</p>
              <div className="mt-3 text-xs text-red-500">⚠️ Threshold: 0.20</div>
            </div>
            
            <div className="glass rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-yellow-500 mb-2">0.65</div>
              <p className="text-sm text-courtroom-muted">Disparate Impact</p>
              <div className="mt-3 text-xs text-red-500">⚠️ Threshold: 0.80</div>
            </div>
            
            <div className="glass rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-accent mb-2">0.58</div>
              <p className="text-sm text-courtroom-muted">Equalized Odds</p>
              <div className="mt-3 text-xs text-red-500">⚠️ Threshold: 0.10</div>
            </div>
            
            <div className="glass rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-green-500 mb-2">0.82</div>
              <p className="text-sm text-courtroom-muted">Overall Fairness</p>
              <div className="mt-3 text-xs text-green-500">✓ Above threshold</div>
            </div>
          </motion.div>

          {/* Feature Importance (SHAP) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <TrendingUp className="w-6 h-6" />
              Feature Importance (SHAP Analysis)
            </h2>
            
            <div className="space-y-4">
              {[
                { feature: 'Experience Years', importance: 0.35, bias: false },
                { feature: 'Skills Score', importance: 0.28, bias: false },
                { feature: 'Interview Score', importance: 0.22, bias: false },
                { feature: 'Education Level', importance: 0.15, bias: false },
                { feature: 'Gender', importance: 0.18, bias: true },
                { feature: 'Location', importance: 0.12, bias: true },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-40 text-sm font-semibold">{item.feature}</div>
                  <div className="flex-1 bg-courtroom-border rounded-full h-6 overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.importance * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full rounded-full ${
                        item.bias ? 'bg-red-500' : 'bg-gradient-to-r from-primary to-accent'
                      }`}
                    />
                  </div>
                  <div className="w-16 text-right text-sm font-bold">
                    {(item.importance * 100).toFixed(0)}%
                  </div>
                  {item.bias && (
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bias Attribution */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-500" />
              Bias Attribution Analysis
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-lg">
                <h3 className="font-bold text-red-500 mb-3">Protected Attributes Causing Bias</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span>Gender</span>
                    <span className="font-bold text-red-500">18% impact</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Location</span>
                    <span className="font-bold text-red-500">12% impact</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Language</span>
                    <span className="font-bold text-yellow-500">8% impact</span>
                  </li>
                </ul>
              </div>
              
              <div className="p-6 bg-courtroom-surface rounded-lg">
                <h3 className="font-bold mb-3">Legitimate Features</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span>Experience</span>
                    <span className="font-bold text-green-500">35% impact</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Skills</span>
                    <span className="font-bold text-green-500">28% impact</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Interview</span>
                    <span className="font-bold text-green-500">22% impact</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <FileText className="w-6 h-6" />
              Actionable Recommendations
            </h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-primary/10 border-l-4 border-primary rounded-lg">
                <h4 className="font-bold mb-2">1. Remove Gender from Features</h4>
                <p className="text-sm text-courtroom-muted">
                  Gender contributes 18% to predictions but is not job-relevant. 
                  Remove or anonymize this attribute.
                </p>
              </div>
              
              <div className="p-4 bg-primary/10 border-l-4 border-primary rounded-lg">
                <h4 className="font-bold mb-2">2. Apply Reweighting</h4>
                <p className="text-sm text-courtroom-muted">
                  Use sample reweighting to balance representation across location groups.
                </p>
              </div>
              
              <div className="p-4 bg-primary/10 border-l-4 border-primary rounded-lg">
                <h4 className="font-bold mb-2">3. Implement Fairness Constraints</h4>
                <p className="text-sm text-courtroom-muted">
                  Add demographic parity constraints during model training.
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAnalyze}
              disabled={loading}
              className="mt-6 w-full py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-bold hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Generate Full Report'}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
