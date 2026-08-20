from fastapi import FastAPI

app = FastAPI(title="Smart City AI Engine")

@app.get("/")
def home():
    return {"status": "online", "service": "Smart City AI Recommendation & Prediction Engine"}

@app.get("/health")
def health():
    return {"status": "healthy"}