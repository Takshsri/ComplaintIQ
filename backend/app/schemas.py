from pydantic import BaseModel, Field


class ComplaintRequest(BaseModel):
    complaint: str = Field(
        ...,
        min_length=10,
        max_length=5000,
        description="Consumer complaint text"
    )


class ComplaintResponse(BaseModel):
    predicted_category: str