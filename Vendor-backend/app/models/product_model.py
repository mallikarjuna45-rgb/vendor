from pydantic import BaseModel, confloat
from typing import Optional

class Product(BaseModel):
    name: str
    description: Optional[str] = None
    price: confloat(gt=0)  # must be greater than 0
    image_url: Optional[str] = None
