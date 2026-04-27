from fastapi import APIRouter
from app.api.v1.endpoints import status, network

router = APIRouter()

router.include_router(status.router, prefix="/status", tags=["Status"])
router.include_router(network.router, prefix="/network", tags=["Network", "GeoJSON"])