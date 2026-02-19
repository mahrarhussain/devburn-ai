"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = require("express");
const predictBurnoutController_1 = require("../controllers/predictBurnoutController");
exports.apiRouter = (0, express_1.Router)();
exports.apiRouter.post('/predict-burnout', predictBurnoutController_1.predictBurnoutController);
