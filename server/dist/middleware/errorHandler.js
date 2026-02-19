"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const errors_1 = require("../utils/errors");
function errorHandler(err, req, res, next) {
    if (err instanceof errors_1.AppError) {
        res.status(err.statusCode).json({
            message: err.message,
            details: err.details ?? null
        });
        return;
    }
    res.status(500).json({
        message: 'Internal server error'
    });
}
