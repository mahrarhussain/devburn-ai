import { motion } from 'framer-motion'
import { useState } from 'react'
import type { PredictRequest } from '../services/burnoutApi'

type BurnoutFormProps = {
  onSubmit: (payload: PredictRequest) => void
}

const defaultState: PredictRequest = {
  codingHours: 6,
  sleepHours: 7,
  meetings: 2,
  weekendWork: false,
  stressLevel: 5,
  breakFrequency: 3
}

export function BurnoutForm({ onSubmit }: BurnoutFormProps) {
  const [form, setForm] = useState(defaultState)

  const updateField = (key: keyof PredictRequest, value: string | number | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div>
        <h3 className="text-2xl font-semibold">Burnout signal check</h3>
        <p className="text-sm text-indigo-100/70">
          Tell us about your week. We will translate it into a burnout score.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="text-white/80">Coding hours per day</span>
          <input
            type="number"
            min={0}
            step="0.5"
            value={form.codingHours}
            onChange={(event) => updateField('codingHours', Number(event.target.value))}
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white outline-none focus:border-indigo-400"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="text-white/80">Sleep hours per night</span>
          <input
            type="number"
            min={0}
            step="0.5"
            value={form.sleepHours}
            onChange={(event) => updateField('sleepHours', Number(event.target.value))}
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white outline-none focus:border-indigo-400"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="text-white/80">Meetings per day</span>
          <input
            type="number"
            min={0}
            step="1"
            value={form.meetings}
            onChange={(event) => updateField('meetings', Number(event.target.value))}
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white outline-none focus:border-indigo-400"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="text-white/80">Stress level (0-10)</span>
          <input
            type="number"
            min={0}
            max={10}
            step="0.5"
            value={form.stressLevel}
            onChange={(event) => updateField('stressLevel', Number(event.target.value))}
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white outline-none focus:border-indigo-400"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="text-white/80">Breaks per day</span>
          <input
            type="number"
            min={0}
            step="0.5"
            value={form.breakFrequency}
            onChange={(event) => updateField('breakFrequency', Number(event.target.value))}
            className="w-full rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-white outline-none focus:border-indigo-400"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="text-white/80">Weekend work</span>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.weekendWork}
              onChange={(event) => updateField('weekendWork', event.target.checked)}
              className="h-5 w-5 rounded border-white/20 bg-white/10 text-indigo-400"
            />
            <span className="text-white/70">
              {form.weekendWork ? 'Yes, often' : 'No, rarely'}
            </span>
          </div>
        </label>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-500 via-sky-400 to-violet-500 px-6 py-3 font-semibold text-slate-950 shadow-xl shadow-indigo-500/30"
      >
        Analyze burnout
      </motion.button>
    </motion.form>
  )
}
