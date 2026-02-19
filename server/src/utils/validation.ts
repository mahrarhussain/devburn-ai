import Joi from 'joi'

export const predictBurnoutSchema = Joi.object({
  codingHours: Joi.number().required(),
  sleepHours: Joi.number().required(),
  meetings: Joi.number().required(),
  weekendWork: Joi.boolean().required(),
  stressLevel: Joi.number().required(),
  breakFrequency: Joi.number().required()
})
