from fastapi import APIRouter, status as HTTP_STATUS
from app.schemas.ResponseBase import ResponseBase
import os


router = APIRouter()

@router.get("/getgeojson", response_model=ResponseBase)
def give_geojson(name: str):
    data_source_base = os.environ.get("DATA_SOURCE_PATH")
    full_path = os.path.join(data_source_base, name)
    
    if not os.path.isfile(full_path):
        return {"message": "File not found!", "status": HTTP_STATUS.HTTP_412_PRECONDITION_FAILED}
    
    # Read the geojson file and convert it to a string
    with open(full_path, 'r') as file:
        geojson_content = file.read()
        return { "message": geojson_content, "status": HTTP_STATUS.HTTP_200_OK }
    return {"message": "An error occurred while reading the file.", "status": HTTP_STATUS.HTTP_500_INTERNAL_SERVER_ERROR}
    

