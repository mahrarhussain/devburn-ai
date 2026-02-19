"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.predictBurnoutSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.predictBurnoutSchema = joi_1.default.object({
    codingHours: joi_1.default.number().required(),
    sleepHours: joi_1.default.number().required(),
    meetings: joi_1.default.number().required(),
    weekendWork: joi_1.default.boolean().required(),
    stressLevel: joi_1.default.number().required(),
    breakFrequency: joi_1.default.number().required()
});
