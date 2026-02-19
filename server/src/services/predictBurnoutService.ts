import axios from 'axios'
import { env } from '../config/env'
import type { PredictBurnoutRequest } from '../utils/types'

export async function predictBurnout(payload: PredictBurnoutRequest) {
  const response = await axios.post(`${env.mlServiceUrl}/predict`, payload)
  return response.data
}
