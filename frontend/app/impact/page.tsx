'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, AlertCircle, Heart } from 'lucide-react'

export default function ImpactPage() {
  const stats = [
    { label: 'Candidates Unfairly Rejected', value: '2,847', icon: Users, color: 'text-red-500' },
    { label: 'Women Disadvantaged', value: '34%', icon: AlertCircle, color: 'text-accent' },
    { label: 'Rural Applicants Affected', value: '28%', icon: TrendingUp, color: 'text-yellow-500' },
    { label: 'Lives Impacted', value: '12K+', icon: Heart, color: 'text-primary' },
  ]

  const groupData = [
    { group: 'Male - Urban', selected: 78, color: 'bg-green-500' },
    { group: 'Female - Urban', selected: 63, color: 'bg-yellow-500' },
    { group: 'Male - Rural', selected: 68, color: 'bg-orange-500' },
    { group: 'Female - Rural', selected: 45, color: 'bg-red-500' },
  ]

  return (
    <div className="min-h-screen bg-courtroom-bg relative">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-courtroom-bg to-courtroom-bg" />
      
      <div className="relative z-10 container mx-auto px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4 text-gradient">THE INVISIBLE VICTIMS</h1>
          <p className="text-xl text-courtroom-muted max-w-3xl mx-auto">
            Behind every biased algorithm are real people whose opportunities were stolen. 
            This is their story.
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-lg p-8 text-center"
            >
              <stat.icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
              <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
              <p className="text-sm text-courtroom-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Emotional Storytelling Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-lg p-12 mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">The Real Impact</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-6xl mb-4">‍💼</div>
              <h3 className="text-xl font-bold mb-2">Priya's Story</h3>
              <p className="text-courtroom-muted text-sm">
                Qualified software engineer with 5 years experience. 
                Rejected 23 times due to gender bias in AI screening.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-6xl mb-4">‍🌾</div>
              <h3 className="text-xl font-bold mb-2">Rajesh's Journey</h3>
              <p className="text-courtroom-muted text-sm">
                Talented developer from rural village. 
                System flagged location as "high risk" despite excellent skills.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-6xl mb-4">👩‍🎓</div>
              <h3 className="text-xl font-bold mb-2">Anjali's Dream</h3>
              <p className="text-courtroom-muted text-sm">
                Top student from regional university. 
                Language bias penalized her Hindi-medium education.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Group Fairness Chart */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-lg p-8 mb-16"
        >
          <h2 className="text-2xl font-bold mb-8">Selection Rates by Demographic Group</h2>
          
          <div className="space-y-6">
            {groupData.map((data, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{data.group}</span>
                  <span className="text-lg font-bold">{data.selected}%</span>
                </div>
                <div className="bg-courtroom-border rounded-full h-8 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${data.selected}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className={`${data.color} h-full rounded-full flex items-center justify-end pr-3`}
                  >
                    <span className="text-xs font-bold text-white">{data.selected}%</span>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-6 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-center text-lg">
              <span className="font-bold text-red-500">33% gap</span> between highest and lowest selected groups
              <br />
              <span className="text-sm text-courtroom-muted">
                This represents thousands of qualified candidates unfairly rejected
              </span>
            </p>
          </div>
        </motion.div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="glass rounded-lg p-8 border-2 border-red-500/30">
            <h3 className="text-2xl font-bold text-red-500 mb-6">Before FairTrial AI</h3>
            <ul className="space-y-4 text-courtroom-muted">
              <li className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                <span>Hidden biases went undetected for years</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                <span>No accountability for discriminatory outcomes</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                <span>Vulnerable groups systematically disadvantaged</span>
              </li>
            </ul>
          </div>

          <div className="glass rounded-lg p-8 border-2 border-green-500/30">
            <h3 className="text-2xl font-bold text-green-500 mb-6">After FairTrial AI</h3>
            <ul className="space-y-4 text-courtroom-muted">
              <li className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <span>Real-time bias detection and prevention</span>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <span>Transparent accountability with audit trails</span>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <span>Equal opportunities for all demographic groups</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Every Decision Matters</h2>
          <p className="text-lg text-courtroom-muted mb-8 max-w-2xl mx-auto">
            Join the movement for fair AI. Test your models, detect biases, and ensure 
            equal opportunities for everyone.
          </p>
          <a
            href="/courtroom"
            className="inline-block px-12 py-4 bg-gradient-to-r from-primary to-accent rounded-lg font-bold text-lg hover:opacity-90 transition"
          >
            Start Fighting Bias Today
          </a>
        </motion.div>
      </div>
    </div>
  )
}
