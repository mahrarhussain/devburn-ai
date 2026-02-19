from fastapi import FastAPI, HTTPException
from app.schema import PredictRequest, PredictResponse
from app.model import load_model, BurnoutModel
import numpy as np

app = FastAPI(title="devburn-ai-ml")

model: BurnoutModel | None = None

@app.on_event("startup")
def startup_event():
    global model
    model = load_model()

@app.post("/predict", response_model=PredictResponse)
def predict(payload: PredictRequest):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")

    features = np.array(
        [
            payload.codingHours,
            payload.sleepHours,
            payload.meetings,
            1 if payload.weekendWork else 0,
            payload.stressLevel,
            payload.breakFrequency,
        ]
    ).reshape(1, -1)

    probability = model.predict_proba(features)

    if probability < 0.34:
        risk_level = "Low"
    elif probability < 0.67:
        risk_level = "Medium"
    else:
        risk_level = "High"

    return PredictResponse(burnoutProbability=probability, riskLevel=risk_level)
