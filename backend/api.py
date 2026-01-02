from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel
import joblib
import numpy as np
import time
import threading

from src.preprocess import clean_text

# Prometheus
from prometheus_client import (
    Counter,
    Histogram,
    Gauge,
    generate_latest,
    CONTENT_TYPE_LATEST
)

# -------------------------
# Load Model & Vectorizer
# -------------------------
model = joblib.load("models/sentiment_model.pkl")
vectorizer = joblib.load("models/tfidf.pkl")

# -------------------------
# FastAPI App
# -------------------------
app = FastAPI(
    title="Sentiment Analysis API",
    description="Predict sentiment of tweets using NLP",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# Prometheus Metrics
# -------------------------
REQUEST_COUNT = Counter(
    "api_requests_total",
    "Total number of API requests",
    ["endpoint"]
)

SENTIMENT_COUNT = Counter(
    "sentiment_predictions_total",
    "Count of sentiment predictions",
    ["sentiment"]  # Positive | Negative | Neutral
)

REQUEST_LATENCY = Histogram(
    "api_request_latency_seconds",
    "API request latency",
    ["endpoint"]
)

MODEL_UP = Gauge(
    "sentiment_model_up",
    "Sentiment model availability (1 = up, 0 = down)"
)

HEARTBEAT = Gauge(
    "sentiment_service_heartbeat",
    "Heartbeat metric to keep Prometheus graph alive"
)

# -------------------------
# Background Heartbeat
# -------------------------
def heartbeat_job():
    while True:
        HEARTBEAT.set(1)
        time.sleep(5)

# -------------------------
# Startup / Shutdown Events
# -------------------------
@app.on_event("startup")
def startup_event():
    MODEL_UP.set(1)
    threading.Thread(target=heartbeat_job, daemon=True).start()

@app.on_event("shutdown")
def shutdown_event():
    MODEL_UP.set(0)

# -------------------------
# Request & Response Models
# -------------------------
class TweetRequest(BaseModel):
    tweet: str

class BulkTweetRequest(BaseModel):
    tweets: list[str]

class PredictionResponse(BaseModel):
    tweet: str
    sentiment: str
    confidence: float

# -------------------------
# Home Endpoint
# -------------------------
@app.get("/")
def home():
    REQUEST_COUNT.labels(endpoint="/").inc()
    return {"message": "Sentiment Analysis API is running"}

# -------------------------
# Metrics Endpoint
# -------------------------
@app.get("/metrics")
def metrics():
    return Response(generate_latest(), media_type=CONTENT_TYPE_LATEST)

# -------------------------
# Prediction Logic (POS / NEG / NEUTRAL)
# -------------------------
def predict_single(tweet_text: str) -> dict:
    cleaned = clean_text(tweet_text)
    vectorized = vectorizer.transform([cleaned])

    prediction = model.predict(vectorized)[0]
    decision = model.decision_function(vectorized)[0]
    confidence = float(1 / (1 + np.exp(-abs(decision))))

    # Neutral threshold logic
    if confidence < 0.6:
        sentiment = "Neutral"
    else:
        sentiment = "Positive" if prediction == 1 else "Negative"

    SENTIMENT_COUNT.labels(sentiment=sentiment).inc()

    return {
        "tweet": tweet_text,
        "sentiment": sentiment,
        "confidence": round(confidence, 3)
    }

# -------------------------
# Single Prediction
# -------------------------
@app.post("/predict", response_model=PredictionResponse)
def predict_sentiment(request: TweetRequest):
    start = time.time()
    REQUEST_COUNT.labels(endpoint="/predict").inc()

    result = predict_single(request.tweet)

    REQUEST_LATENCY.labels(endpoint="/predict").observe(time.time() - start)
    return result

# -------------------------
# Bulk Prediction
# -------------------------
@app.post("/predict-bulk", response_model=list[PredictionResponse])
def predict_bulk(request: BulkTweetRequest):
    start = time.time()
    REQUEST_COUNT.labels(endpoint="/predict-bulk").inc()

    results = [predict_single(t) for t in request.tweets]

    REQUEST_LATENCY.labels(endpoint="/predict-bulk").observe(time.time() - start)
    return results
