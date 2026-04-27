from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import router as api_router
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title = "RFBF Backend",
    description = "A clean, scalable, easy spinup FastAPI Backend",
    version = "1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include primary router
app.include_router(api_router, prefix="/api")

