"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.predictBurnoutController = predictBurnoutController;
const validation_1 = require("../utils/validation");
const predictBurnoutService_1 = require("../services/predictBurnoutService");
const errors_1 = require("../utils/errors");
async function predictBurnoutController(req, res, next) {
    try {
        const { error, value } = validation_1.predictBurnoutSchema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true
        });
        if (error) {
            throw new errors_1.AppError('Validation failed', 400, error.details);
        }
        const prediction = await (0, predictBurnoutService_1.predictBurnout)(value);
        res.json(prediction);
    }
    catch (err) {
        next(err);
    }
}
