import os
import pandas as pd
import joblib
from preprocess import clean_text
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# -------------------------------
# Base directories
# -------------------------------
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # points to 'backend' folder
DATA_PATH = os.path.join(BASE_DIR, "data", "test.csv")
MODEL_PATH = os.path.join(BASE_DIR, "models", "sentiment_model.pkl")
VECTORIZER_PATH = os.path.join(BASE_DIR, "models", "tfidf.pkl")

# -------------------------------
# 1️⃣ Load Test Data
# -------------------------------
test_df = pd.read_csv(DATA_PATH)
test_df.columns = ["sentence", "sentiment"]

# -------------------------------
# 2️⃣ Preprocess Text
# -------------------------------
test_df["sentence"] = test_df["sentence"].apply(clean_text)

# -------------------------------
# 3️⃣ Load Model + Vectorizer
# -------------------------------
model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECTORIZER_PATH)

X_test = vectorizer.transform(test_df["sentence"])
y_test = test_df["sentiment"]

# -------------------------------
# 4️⃣ Make Predictions
# -------------------------------
y_pred = model.predict(X_test)

# -------------------------------
# 5️⃣ Evaluate
# -------------------------------
accuracy = accuracy_score(y_test, y_pred)
print("Accuracy:", accuracy)
print("\nClassification Report:\n", classification_report(y_test, y_pred))
print("\nConfusion Matrix:\n", confusion_matrix(y_test, y_pred))
