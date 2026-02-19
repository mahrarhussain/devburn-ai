from __future__ import annotations

from dataclasses import dataclass
import numpy as np
from joblib import dump, load
from sklearn.linear_model import LogisticRegression
from pathlib import Path

MODEL_PATH = Path(__file__).parent / "burnout_model.joblib"

@dataclass
class BurnoutModel:
    model: LogisticRegression

    def predict_proba(self, features: np.ndarray) -> float:
        proba = self.model.predict_proba(features)[0][1]
        return float(proba)

def _generate_synthetic_data(samples: int = 2000, seed: int = 42):
    rng = np.random.default_rng(seed)

    coding_hours = rng.normal(6, 2, samples).clip(0, 12)
    sleep_hours = rng.normal(7, 1.5, samples).clip(3, 9)
    meetings = rng.poisson(2, samples).clip(0, 8)
    weekend_work = rng.integers(0, 2, samples)
    stress_level = rng.normal(5, 2.5, samples).clip(0, 10)
    break_frequency = rng.normal(3, 1.5, samples).clip(0, 6)

    X = np.column_stack(
        [
            coding_hours,
            sleep_hours,
            meetings,
            weekend_work,
            stress_level,
            break_frequency,
        ]
    )

    # Higher coding hours, meetings, weekend work, and stress increase burnout.
    # Sleep hours and break frequency reduce burnout risk.
    logits = (
        0.35 * coding_hours
        - 0.45 * sleep_hours
        + 0.25 * meetings
        + 0.8 * weekend_work
        + 0.4 * stress_level
        - 0.3 * break_frequency
        - 1.0
    )

    probs = 1 / (1 + np.exp(-logits))
    y = rng.binomial(1, probs)

    return X, y

def train_model() -> BurnoutModel:
    X, y = _generate_synthetic_data()
    model = LogisticRegression(max_iter=500)
    model.fit(X, y)
    return BurnoutModel(model=model)

def load_model() -> BurnoutModel:
    if MODEL_PATH.exists():
        model = load(MODEL_PATH)
        return BurnoutModel(model=model)

    burnout_model = train_model()
    dump(burnout_model.model, MODEL_PATH)
    return burnout_model
