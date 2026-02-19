import { useState } from 'react'
import { Home } from '../pages/Home'
import { Result } from '../pages/Result'
import type { PredictResponse, PredictRequest } from '../services/burnoutApi'
import { predictBurnout } from '../services/burnoutApi'

export function App() {
  const [result, setResult] = useState<PredictResponse | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (payload: PredictRequest) => {
    setLoading(true)
    try {
      const data = await predictBurnout(payload)
      setResult(data)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
  }

  return result ? (
    <Result result={result} onReset={handleReset} />
  ) : (
    <Home onSubmit={handleSubmit} loading={loading} />
  )
}
