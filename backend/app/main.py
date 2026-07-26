from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api.routers import pages, simulation

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# Allow React frontend to access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Main page-based API routes
app.include_router(pages.router, prefix="/api", tags=["pages"])

# Simulation tick endpoint (polled by React every 3s)
app.include_router(simulation.router, prefix="/simulation", tags=["simulation"])

@app.get("/health")
def health_check():
    return {"status": "healthy"}
