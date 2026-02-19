"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.predictBurnout = predictBurnout;
const axios_1 = __importDefault(require("axios"));
const env_1 = require("../config/env");
async function predictBurnout(payload) {
    const response = await axios_1.default.post(`${env_1.env.mlServiceUrl}/predict`, payload);
    return response.data;
}
