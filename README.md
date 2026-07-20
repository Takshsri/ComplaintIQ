# 🤖 ComplaintIQ – AI-Powered Consumer Complaint Classification System

ComplaintIQ is an end-to-end Machine Learning web application that automatically classifies consumer complaints into predefined categories using Natural Language Processing (NLP) and a Linear Support Vector Machine (SVM) model.

The application provides a modern React frontend and a FastAPI backend, enabling users to submit complaint text and instantly receive the predicted complaint category.

---

## 🚀 Features

- 📝 Classify consumer complaints in real time
- 🧹 Complete NLP preprocessing pipeline
- 📊 TF-IDF Vectorization
- 🤖 Linear SVM Machine Learning model
- ⚡ FastAPI REST API
- 🎨 Modern React + TypeScript frontend
- 📱 Responsive UI with Tailwind CSS
- 🔄 Real-time predictions

---


# 🛠 Tech Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- Axios
- Vite

### Backend

- FastAPI
- Python
- Scikit-learn
- Joblib
- NLTK
- Uvicorn

### Machine Learning

- TF-IDF Vectorizer
- Linear Support Vector Machine (Linear SVM)

---

# 📂 Project Structure

```
ComplaintIQ/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── predictor.py
│   │   ├── preprocessing.py
│   │   ├── schemas.py
│   │   ├── config.py
│   │   ├── exceptions.py
│   │   ├── logger.py
│   │   └── models/
│   │       ├── best_model.pkl
│   │       ├── tfidf_vectorizer.pkl
│   │       └── label_encoder.pkl
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   └── package.json
│
├── notebooks/
│
└── README.md
```

---

# 📊 Dataset

Dataset: **Consumer Financial Protection Bureau (CFPB) Consumer Complaint Dataset**

The dataset contains thousands of real-world consumer complaints covering multiple financial products and services.

---

# ⚙️ Machine Learning Pipeline

### Data Cleaning

- Remove missing values
- Remove duplicates

### NLP Preprocessing

- Lowercase conversion
- URL removal
- HTML removal
- Number removal
- Punctuation removal
- Whitespace normalization
- Tokenization
- Stopword removal
- Lemmatization

### Feature Engineering

- Label Encoding
- Train-Test Split
- TF-IDF Vectorization

### Model Training

Models trained:

- Logistic Regression
- Multinomial Naive Bayes
- Linear SVM ✅ (Best Model)

---

# 📈 Model Performance

| Model | Accuracy |
|--------|----------|
| Logistic Regression | 82.88% |
| Multinomial Naive Bayes | 81.36% |
| **Linear SVM** | **83.76%** |

Linear SVM achieved the highest accuracy and was selected as the final production model.

---

# 🌐 API Endpoint

### Predict Complaint

**POST**

```
/predict
```

Request

```json
{
    "complaint": "I was charged twice for my credit card payment."
}
```

Response

```json
{
    "predicted_category": "Credit Card"
}
```

---

# ▶️ Installation

## Clone Repository

```bash
git clone https://github.com/Takshsri/ComplaintIQ.git
```

---

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs on

```
http://127.0.0.1:8000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🔮 Future Improvements

- Confidence score visualization
- Prediction history
- Authentication
- Complaint analytics dashboard
- Docker deployment
- CI/CD Pipeline
- Cloud deployment
- Model retraining pipeline

---

# 👨‍💻 Author

**Ramya Mannam**

GitHub: https://github.com/Takshsri



---

# ⭐ If you found this project useful

Please consider giving it a ⭐ on GitHub.