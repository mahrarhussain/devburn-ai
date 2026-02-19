import { motion } from 'framer-motion'
import { ScoreCard } from '../components/ScoreCard'
import type { PredictResponse } from '../services/burnoutApi'

type ResultProps = {
  result: PredictResponse
  onReset: () => void
}

export function Result({ result, onReset }: ResultProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid w-full gap-10"
        >
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-200">
                Result
              </p>
              <h2 className="text-3xl font-semibold">Burnout forecast</h2>
            </div>
            <button
              onClick={onReset}
              className="rounded-full border border-white/20 px-5 py-2 text-sm text-white/80 transition hover:border-white/60 hover:text-white"
            >
              New assessment
            </button>
          </div>

          <ScoreCard result={result} />

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-indigo-100/80">
            Tip: add a short break every 90 minutes to reduce burnout probability.
          </div>
        </motion.div>
      </div>
    </div>
  )
}
