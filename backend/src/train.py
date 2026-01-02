import pandas as pd
import joblib
from preprocess import clean_text
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC

# -------------------------------
# 1️⃣ Load Train Data
# -------------------------------
train_df = pd.read_csv("data/train.csv")
train_df.columns = ["sentence", "sentiment"]

# Optional: sample for faster training
train_df = train_df.sample(200000, random_state=42)

# -------------------------------
# 2️⃣ Preprocess Text
# -------------------------------
train_df["sentence"] = train_df["sentence"].apply(clean_text)

# -------------------------------
# 3️⃣ TF-IDF Vectorizer (ngram 1-3)
# -------------------------------
vectorizer = TfidfVectorizer(
    max_features=5000,
    ngram_range=(1,3)  # unigrams + bigrams + trigrams
)

X_train = vectorizer.fit_transform(train_df["sentence"])
y_train = train_df["sentiment"]

# -------------------------------
# 4️⃣ Train Linear SVM
# -------------------------------
model = LinearSVC(max_iter=5000)
model.fit(X_train, y_train)

# -------------------------------
# 5️⃣ Save Model and Vectorizer
# -------------------------------
joblib.dump(model, "models/sentiment_model.pkl")
joblib.dump(vectorizer, "models/tfidf.pkl")

print("✅ Linear SVM trained with TF-IDF (1-3) and saved successfully")
