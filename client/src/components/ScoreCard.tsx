import { motion } from 'framer-motion'
import type { PredictResponse } from '../services/burnoutApi'

const RISK_COLORS: Record<string, { stroke: string; text: string; badge: string }> = {
  Low: {
    stroke: '#4ade80',
    text: 'text-emerald-300',
    badge: 'bg-emerald-500/20 text-emerald-200'
  },
  Medium: {
    stroke: '#facc15',
    text: 'text-yellow-200',
    badge: 'bg-yellow-500/20 text-yellow-100'
  },
  High: {
    stroke: '#fb7185',
    text: 'text-rose-300',
    badge: 'bg-rose-500/20 text-rose-200'
  }
}

type ScoreCardProps = {
  result: PredictResponse
}

export function ScoreCard({ result }: ScoreCardProps) {
  const radius = 88
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(Math.max(result.burnoutProbability, 0), 1)
  const offset = circumference * (1 - progress)
  const color = RISK_COLORS[result.riskLevel] ?? RISK_COLORS.Medium

  return (
    <div className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10 lg:grid-cols-[1fr_1.3fr]">
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="relative">
          <svg width="220" height="220" className="-rotate-90">
            <circle
              cx="110"
              cy="110"
              r={radius}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="18"
              fill="transparent"
            />
            <motion.circle
              cx="110"
              cy="110"
              r={radius}
              stroke={color.stroke}
              strokeWidth="18"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-4xl font-semibold">
              {Math.round(progress * 100)}%
            </p>
            <span className="text-xs uppercase tracking-[0.25em] text-white/60">
              Burnout
            </span>
          </div>
        </div>
        <span className={`rounded-full px-4 py-1 text-xs font-semibold ${color.badge}`}>
          {result.riskLevel} risk
        </span>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-semibold">Risk summary</h3>
        <p className={`text-lg ${color.text}`}>
          Your current workload signals a {result.riskLevel.toLowerCase()} burnout risk.
        </p>
        <div className="grid gap-3 text-sm text-indigo-100/80">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span>Burnout probability</span>
            <span className="font-semibold text-white">
              {(progress * 100).toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span>Risk indicator</span>
            <span className="font-semibold text-white">{result.riskLevel}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
