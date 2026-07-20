from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.logger import logger
from app.predictor import predict_complaint
from app.schemas import ComplaintRequest, ComplaintResponse
from app.exceptions import register_exception_handlers
from app.config import settings
app = FastAPI(
    title=settings.APP_NAME,
    description=settings.APP_DESCRIPTION,
    version=settings.APP_VERSION,
)

logger.info("ComplaintIQ API started successfully.")
register_exception_handlers(app)

# Allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL], # Change this to your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to ComplaintIQ API",
        "status": "Running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.post(
    "/predict",
    response_model=ComplaintResponse
)
def predict(request: ComplaintRequest):

    logger.info("Received prediction request")

    prediction = predict_complaint(request.complaint)

    logger.info(f"Predicted category: {prediction}")

    return ComplaintResponse(
        predicted_category=prediction
    )