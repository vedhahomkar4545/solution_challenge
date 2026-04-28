'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gavel, Shield, AlertTriangle, CheckCircle, XCircle, Scale } from 'lucide-react'

export default function CourtroomPage() {
  const [trialStarted, setTrialStarted] = useState(false)
  const [currentPhase, setCurrentPhase] = useState<'charges' | 'evidence' | 'verdict'>('charges')
  const [verdict, setVerdict] = useState<'fair' | 'biased' | 'improvement' | null>(null)

  const charges = [
    { type: 'Gender Bias', severity: 73, evidence: 'Female candidates scored 15% lower' },
    { type: 'Location Bias', severity: 45, evidence: 'Rural applicants disadvantaged by 10%' },
    { type: 'Language Bias', severity: 38, evidence: 'Regional language speakers penalized' },
  ]

  const startTrial = () => {
    setTrialStarted(true)
    setCurrentPhase('charges')
    
    // Simulate trial progression
    setTimeout(() => setCurrentPhase('evidence'), 3000)
    setTimeout(() => {
      setCurrentPhase('verdict')
      setVerdict('biased')
    }, 6000)
  }

  return (
    <div className="min-h-screen bg-courtroom-bg relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-courtroom-bg to-courtroom-bg" />
      
      <div className="relative z-10 container mx-auto px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Scale className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4 text-gradient">AI COURTROOM</h1>
          <p className="text-courtroom-muted text-lg">Where AI models face justice</p>
        </motion.div>

        {/* Courtroom Scene */}
        <div className="max-w-6xl mx-auto">
          {/* Judge's Bench */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-lg p-8 mb-12 text-center"
          >
            <div className="text-6xl mb-4">👨‍⚖️</div>
            <h2 className="text-2xl font-bold mb-2">THE HONORABLE AI JUDGE</h2>
            <p className="text-courtroom-muted">Presiding over fairness proceedings</p>
          </motion.div>

          {/* Defendant Podium */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-lg p-8 mb-12 text-center relative"
          >
            <div className="text-6xl mb-4">🤖</div>
            <h2 className="text-3xl font-bold mb-2">FINNY AI</h2>
            <p className="text-accent font-semibold">DEFENDANT - Hiring Model v1.0</p>
            
            {!trialStarted && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startTrial}
                className="mt-6 px-8 py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-bold hover:opacity-90 transition"
              >
                <Gavel className="inline w-5 h-5 mr-2" />
                BEGIN TRIAL
              </motion.button>
            )}
          </motion.div>

          {/* Trial Progression */}
          <AnimatePresence>
            {trialStarted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Charges Phase */}
                {currentPhase === 'charges' && (
                  <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6 mb-12"
                  >
                    <h3 className="text-2xl font-bold text-center mb-8">
                      <AlertTriangle className="inline w-6 h-6 mr-2 text-yellow-500" />
                      CHARGES FILED
                    </h3>
                    
                    {charges.map((charge, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.5 }}
                        className="glass rounded-lg p-6 border-l-4 border-accent"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xl font-bold">{charge.type}</h4>
                          <span className="text-accent font-bold text-2xl">{charge.severity}%</span>
                        </div>
                        <p className="text-courtroom-muted">{charge.evidence}</p>
                        <div className="mt-3 bg-courtroom-border rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${charge.severity}%` }}
                            transition={{ duration: 1, delay: index * 0.5 }}
                            className="bg-gradient-to-r from-primary to-accent h-full rounded-full"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* Evidence Phase */}
                {currentPhase === 'evidence' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass rounded-lg p-8 mb-12"
                  >
                    <h3 className="text-2xl font-bold text-center mb-6">
                      <Shield className="inline w-6 h-6 mr-2 text-primary" />
                      EVIDENCE PRESENTED
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center p-6 bg-courtroom-surface rounded-lg">
                        <div className="text-4xl font-bold text-accent mb-2">0.73</div>
                        <p className="text-sm text-courtroom-muted">Demographic Parity Difference</p>
                      </div>
                      <div className="text-center p-6 bg-courtroom-surface rounded-lg">
                        <div className="text-4xl font-bold text-yellow-500 mb-2">0.65</div>
                        <p className="text-sm text-courtroom-muted">Disparate Impact Ratio</p>
                      </div>
                      <div className="text-center p-6 bg-courtroom-surface rounded-lg">
                        <div className="text-4xl font-bold text-red-500 mb-2">247</div>
                        <p className="text-sm text-courtroom-muted">Candidates Affected</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Verdict Phase */}
                {currentPhase === 'verdict' && verdict && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="glass rounded-lg p-12 text-center"
                  >
                    {verdict === 'biased' ? (
                      <>
                        <XCircle className="w-24 h-24 text-red-500 mx-auto mb-6" />
                        <h3 className="text-4xl font-bold text-red-500 mb-4">GUILTY</h3>
                        <p className="text-xl text-courtroom-muted mb-6">BIAS DETECTED</p>
                        <div className="space-y-4 text-left max-w-2xl mx-auto">
                          <p className="text-lg">The model has been found to discriminate based on:</p>
                          <ul className="list-disc list-inside space-y-2 text-courtroom-muted">
                            <li>Gender (15% disadvantage for female candidates)</li>
                            <li>Location (10% disadvantage for rural applicants)</li>
                            <li>Language preference (8% penalty for regional languages)</li>
                          </ul>
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-8 p-6 bg-primary/10 rounded-lg border border-primary/30"
                          >
                            <h4 className="font-bold mb-2">RECOMMENDED ACTIONS:</h4>
                            <ul className="text-sm space-y-2 text-courtroom-muted">
                              <li>• Retrain model with balanced dataset</li>
                              <li>• Apply fairness constraints during training</li>
                              <li>• Implement counterfactual testing pipeline</li>
                              <li>• Regular fairness audits required</li>
                            </ul>
                          </motion.div>
                        </div>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-24 h-24 text-green-500 mx-auto mb-6" />
                        <h3 className="text-4xl font-bold text-green-500 mb-4">NOT GUILTY</h3>
                        <p className="text-xl text-courtroom-muted">MODEL IS FAIR</p>
                      </>
                    )}
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
