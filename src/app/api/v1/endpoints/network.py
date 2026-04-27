from fastapi import APIRouter
from app.schemas.ResponseBase import ResponseBase

router = APIRouter()

@router.get("/getgeojson", response_model=ResponseBase)
def give_geojson(name:str):
    return { "message": name, "status": 200 }
    