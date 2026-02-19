import { motion } from 'framer-motion'
import { BurnoutForm } from '../components/BurnoutForm'
import { Loader } from '../components/Loader'
import type { PredictRequest } from '../services/burnoutApi'

type HomeProps = {
  onSubmit: (payload: PredictRequest) => void
  loading: boolean
}

export function Home({ onSubmit, loading }: HomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid w-full gap-10 lg:grid-cols-[1.2fr_1fr]"
        >
          <section className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-200">
              devburn-ai
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Burnout risk insights for the week ahead.
            </h1>
            <p className="text-lg text-indigo-100/80">
              Share your work rhythm and let the model estimate your burnout risk.
              Tune your schedule before it burns you out.
            </p>
            <div className="flex items-center gap-3 text-sm text-indigo-200/80">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              ML-powered predictions ready.
            </div>
          </section>

          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500/30 via-sky-400/20 to-violet-500/30 blur-2xl" />
            <div className="relative rounded-3xl border border-white/15 bg-glass/30 p-8 shadow-glass backdrop-blur-2xl">
              {loading ? (
                <Loader label="Analyzing burnout signals..." />
              ) : (
                <BurnoutForm onSubmit={onSubmit} />
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
