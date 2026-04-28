'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Activity, Settings, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import { fairhireAPI } from '@/lib/api'

export default function FairHirePage() {
  const [config, setConfig] = useState({
    enforcement_mode: 'LENIENT',
    threshold: 0.7,
  })
  
  const [logs, setLogs] = useState<any[]>([
    { timestamp: '2024-01-15 10:23:45', model: 'Hiring Model v1', fairness: 0.85, decision: 'APPROVED' },
    { timestamp: '2024-01-15 10:24:12', model: 'Hiring Model v1', fairness: 0.45, decision: 'BLOCKED' },
    { timestamp: '2024-01-15 10:25:33', model: 'Hiring Model v1', fairness: 0.62, decision: 'MODIFIED' },
    { timestamp: '2024-01-15 10:26:01', model: 'Hiring Model v1', fairness: 0.91, decision: 'APPROVED' },
  ])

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
          <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4 text-gradient">FAIRHIRE API</h1>
          <p className="text-courtroom-muted text-lg">Real-Time Bias Firewall</p>
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configuration Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Settings className="w-6 h-6" />
              Configuration
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-courtroom-muted mb-3">Enforcement Mode</label>
                <div className="space-y-2">
                  {['STRICT', 'LENIENT', 'CORRECT'].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setConfig({...config, enforcement_mode: mode})}
                      className={`w-full px-4 py-3 rounded-lg text-left transition ${
                        config.enforcement_mode === mode
                          ? 'bg-primary text-white'
                          : 'bg-courtroom-surface hover:bg-courtroom-border'
                      }`}
                    >
                      <div className="font-bold">{mode}</div>
                      <div className="text-xs text-courtroom-muted mt-1">
                        {mode === 'STRICT' && 'Block all biased predictions'}
                        {mode === 'LENIENT' && 'Warn but allow biased predictions'}
                        {mode === 'CORRECT' && 'Auto-adjust biased predictions'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-courtroom-muted mb-3">
                  Fairness Threshold: {config.threshold}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={config.threshold}
                  onChange={(e) => setConfig({...config, threshold: Number(e.target.value)})}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-courtroom-muted mt-2">
                  <span>0.0 (Lenient)</span>
                  <span>1.0 (Strict)</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Live Monitoring */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 glass rounded-lg p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Activity className="w-6 h-6" />
              Live Decision Log
            </h2>
            
            <div className="space-y-4">
              {logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-courtroom-surface rounded-lg flex justify-between items-center"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-xs text-courtroom-muted">{log.timestamp}</span>
                      <span className="text-sm font-semibold">{log.model}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-xs text-courtroom-muted mb-1">Fairness</div>
                      <div className={`text-lg font-bold ${
                        log.fairness >= 0.7 ? 'text-green-500' : 
                        log.fairness >= 0.5 ? 'text-yellow-500' : 'text-red-500'
                      }`}>
                        {(log.fairness * 100).toFixed(0)}%
                      </div>
                    </div>
                    
                    <div className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                      log.decision === 'APPROVED' ? 'bg-green-500/20 text-green-500' :
                      log.decision === 'BLOCKED' ? 'bg-red-500/20 text-red-500' :
                      'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {log.decision === 'APPROVED' && <CheckCircle className="w-4 h-4" />}
                      {log.decision === 'BLOCKED' && <XCircle className="w-4 h-4" />}
                      {log.decision === 'MODIFIED' && <AlertTriangle className="w-4 h-4" />}
                      <span className="font-bold text-sm">{log.decision}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* API Usage Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-7xl mx-auto glass rounded-lg p-8"
        >
          <h2 className="text-2xl font-bold mb-6">API Usage Statistics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-courtroom-surface rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">1,247</div>
              <p className="text-sm text-courtroom-muted">Total Requests Today</p>
            </div>
            
            <div className="text-center p-6 bg-courtroom-surface rounded-lg">
              <div className="text-4xl font-bold text-green-500 mb-2">892</div>
              <p className="text-sm text-courtroom-muted">Approved (71.5%)</p>
            </div>
            
            <div className="text-center p-6 bg-courtroom-surface rounded-lg">
              <div className="text-4xl font-bold text-red-500 mb-2">187</div>
              <p className="text-sm text-courtroom-muted">Blocked (15.0%)</p>
            </div>
            
            <div className="text-center p-6 bg-courtroom-surface rounded-lg">
              <div className="text-4xl font-bold text-yellow-500 mb-2">168</div>
              <p className="text-sm text-courtroom-muted">Modified (13.5%)</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
