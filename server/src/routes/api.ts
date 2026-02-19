import { Router } from 'express'
import { predictBurnoutController } from '../controllers/predictBurnoutController'

export const apiRouter = Router()

apiRouter.post('/predict-burnout', predictBurnoutController)
