from pydantic import BaseModel, Field

class PredictRequest(BaseModel):
    codingHours: float = Field(..., ge=0)
    sleepHours: float = Field(..., ge=0)
    meetings: float = Field(..., ge=0)
    weekendWork: bool
    stressLevel: float = Field(..., ge=0)
    breakFrequency: float = Field(..., ge=0)

class PredictResponse(BaseModel):
    burnoutProbability: float
    riskLevel: str
