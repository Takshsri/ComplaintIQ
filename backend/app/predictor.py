from pathlib import Path

import joblib

from app.preprocessing import preprocess_text


# Get the current directory
BASE_DIR = Path(__file__).resolve().parent

# Path to the models folder
MODEL_DIR = BASE_DIR / "models"

# Load saved ML artifacts only once
model = joblib.load(MODEL_DIR / "best_model.pkl")
vectorizer = joblib.load(MODEL_DIR / "tfidf_vectorizer.pkl")
label_encoder = joblib.load(MODEL_DIR / "label_encoder.pkl")


def predict_complaint(complaint: str) -> str:
    """
    Predict the complaint category.
    """

    # Step 1: Clean the complaint
    cleaned_text = preprocess_text(complaint)

    # Step 2: Convert text to TF-IDF features
    vector = vectorizer.transform([cleaned_text])

    # Step 3: Predict encoded label
    prediction = model.predict(vector)

    # Step 4: Convert numeric label back to category name
    category = label_encoder.inverse_transform(prediction)

    return category[0]