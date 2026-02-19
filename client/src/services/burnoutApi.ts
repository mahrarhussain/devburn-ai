import axios from 'axios'

export type PredictRequest = {
  codingHours: number
  sleepHours: number
  meetings: number
  weekendWork: boolean
  stressLevel: number
  breakFrequency: number
}

export type PredictResponse = {
  burnoutProbability: number
  riskLevel: 'Low' | 'Medium' | 'High'
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000'
})

export async function predictBurnout(payload: PredictRequest) {
  const { data } = await api.post<PredictResponse>('/api/predict-burnout', payload)
  return data
}
