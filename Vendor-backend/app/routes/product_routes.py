from fastapi import APIRouter, HTTPException, UploadFile, File, Query,Form
from bson import ObjectId
from app.models.product_model import Product
from app.database import db
from app.services.cloudinary_service import upload_image

router = APIRouter(prefix="/api/products", tags=["Products"])

@router.post("/")
async def create_product(
    name: str = Form(...),
    description: str = Form(...),
    price: float = Form(...),
    file: UploadFile = File(None)
):
    if price <= 0:
        raise HTTPException(status_code=400, detail="Price must be greater than 0")

    image_url = None
    if file:
        image_url = upload_image(file.file)

    product = Product(
        name=name,
        description=description,
        price=price,
        image_url=image_url
    )

    result = db.products.insert_one(product.dict())
    return {"message": "Product created successfully", "product_id": str(result.inserted_id)}

#Get All Products (with pagination)
@router.get("/")
async def get_products(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1)
):
    skip = (page - 1) * limit
    products = list(db.products.find().skip(skip).limit(limit))
    for p in products:
        p["_id"] = str(p["_id"])
    total = db.products.count_documents({})
    return {
        "total": total,
        "page": page,
        "limit": limit,
        "products": products
    }

# Delete Product by ID
@router.delete("/{id}")
async def delete_product(id: str):
    result = db.products.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"message": "Product deleted successfully"}
