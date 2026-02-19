import dotenv from 'dotenv'

dotenv.config()

export const env = {
  port: Number(process.env.PORT ?? 4000),
  mlServiceUrl: process.env.ML_SERVICE_URL ?? 'http://localhost:8000'
}
