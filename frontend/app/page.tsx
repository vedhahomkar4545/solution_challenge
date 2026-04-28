'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Scale, Shield, Users, Gavel, TrendingUp, Activity } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-courtroom-bg relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-courtroom-bg to-courtroom-bg" />
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-500/30 rounded-full"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-8 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Scale className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold tracking-wider">FAIRTRIAL AI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#product" className="text-sm text-courtroom-muted hover:text-courtroom-text transition">PRODUCT</Link>
          <Link href="/#how-it-works" className="text-sm text-courtroom-muted hover:text-courtroom-text transition">HOW IT WORKS</Link>
          <Link href="/impact" className="text-sm text-courtroom-muted hover:text-courtroom-text transition">IMPACT</Link>
          <Link href="/#about" className="text-sm text-courtroom-muted hover:text-courtroom-text transition">ABOUT US</Link>
          <Link href="/courtroom" className="px-6 py-2 border border-accent text-accent rounded-full hover:bg-accent hover:text-white transition text-sm">
            GET STARTED
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side - Mission & SDG */}
          <div className="lg:col-span-3 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-xs text-courtroom-muted uppercase tracking-wider mb-2">OUR MISSION</h3>
              <p className="text-lg leading-relaxed">
                Building fairer AI systems for a just tomorrow.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-xs text-courtroom-muted uppercase tracking-wider">SDG ALIGNMENT</h3>
              <div className="flex flex-col gap-3">
                <div className="glass px-4 py-3 rounded-lg flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-sm">10</div>
                  <span className="text-xs">Reduced Inequalities</span>
                </div>
                <div className="glass px-4 py-3 rounded-lg flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-sm">16</div>
                  <span className="text-xs">Peace, Justice & Strong Institutions</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center - Defendant Figure */}
          <div className="lg:col-span-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              {/* Scale of Justice Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 border-2 border-primary/30 rounded-full animate-pulse-slow" />
              </div>

              {/* Defendant Podium */}
              <div className="glass rounded-lg p-12 relative">
                <div className="text-6xl mb-6">⚖️</div>
                <h1 className="text-4xl font-bold mb-2 tracking-wider">FINNY AI</h1>
                <p className="text-courtroom-muted uppercase tracking-widest text-sm mb-6">DEFENDANT</p>
                
                <div className="border-t border-courtroom-border pt-6">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="text-xl"
                  >
                    VERDICT: <span className="text-accent font-bold">BIAS DETECTED</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - System Status */}
          <div className="lg:col-span-3 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-xs text-courtroom-muted uppercase tracking-wider mb-2">THE FUTURE IS</h3>
              <p className="text-lg leading-relaxed">
                Intelligent.<br />
                Accountable.<br />
                Unbiased.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <h3 className="text-xs text-courtroom-muted uppercase tracking-wider mb-4">SYSTEM STATUS</h3>
              <div className="glass rounded-full w-20 h-20 mx-auto flex items-center justify-center relative">
                <Activity className="w-8 h-8 text-accent animate-pulse" />
                <div className="absolute inset-0 border-2 border-accent/30 rounded-full animate-ping" />
              </div>
              <p className="text-xs text-courtroom-muted mt-3">ANALYZING</p>
            </motion.div>
          </div>
        </div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <Link href="/analytics" className="glass rounded-lg p-6 hover:border-primary/50 transition group">
            <Shield className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm font-bold mb-2 uppercase">BIAS DETECTION</h3>
            <p className="text-xs text-courtroom-muted">Advanced fairness assessment engine</p>
          </Link>

          <Link href="/shadow-sim" className="glass rounded-lg p-6 hover:border-primary/50 transition group">
            <Users className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm font-bold mb-2 uppercase">SHADOW SIMULATION</h3>
            <p className="text-xs text-courtroom-muted">Counterfactual analysis across user profiles</p>
          </Link>

          <Link href="/courtroom" className="glass rounded-lg p-6 hover:border-primary/50 transition group">
            <Gavel className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm font-bold mb-2 uppercase">AI COURTROOM</h3>
            <p className="text-xs text-courtroom-muted">Explainable verdicts with actionable recommendations</p>
          </Link>

          <Link href="/fairhire" className="glass rounded-lg p-6 hover:border-primary/50 transition group">
            <TrendingUp className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm font-bold mb-2 uppercase">CONTINUOUS IMPROVEMENT</h3>
            <p className="text-xs text-courtroom-muted">Monitor, improve and ensure fairness over time</p>
          </Link>
        </motion.div>
      </main>
    </div>
  )
}
