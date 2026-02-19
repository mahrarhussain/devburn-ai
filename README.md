# devburn-ai

## Overview
devburn-ai is a full-stack app that predicts developer burnout risk based on input signals (e.g., coding hours, sleep, meetings). The frontend collects user inputs, the Node/Express backend validates and forwards requests, and the FastAPI ML service returns a burnout probability and risk level.

## Tech Stack
- Frontend: React, TypeScript, Vite, Tailwind CSS, Framer Motion
- Backend: Node.js, Express, TypeScript, Axios, Joi
- ML service: FastAPI, Uvicorn, scikit-learn, NumPy, joblib, Pydantic

## Run Instructions

### Run ML service
```bash
uvicorn app.main:app --reload --port 8000
```

### Run backend
```bash
npm run dev
```

### Run frontend
```bash
npm run dev
```