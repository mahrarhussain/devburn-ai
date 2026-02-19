import type { Request, Response, NextFunction } from 'express'
import { predictBurnoutSchema } from '../utils/validation'
import { predictBurnout } from '../services/predictBurnoutService'
import { AppError } from '../utils/errors'

export async function predictBurnoutController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { error, value } = predictBurnoutSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true
    })

    if (error) {
      throw new AppError('Validation failed', 400, error.details)
    }

    const prediction = await predictBurnout(value)
    res.json(prediction)
  } catch (err) {
    next(err)
  }
}
