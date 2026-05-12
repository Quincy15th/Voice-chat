import pandas as pd
import joblib
<<<<<<< HEAD
from pathlib import Path

from sklearn.pipeline import Pipeline
=======

from pathlib import Path

from sklearn.pipeline import FeatureUnion, Pipeline
>>>>>>> 6f7925b (hoan thien tinh nang)
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

BASE_DIR = Path(__file__).resolve().parent.parent
<<<<<<< HEAD
=======

>>>>>>> 6f7925b (hoan thien tinh nang)
DATA_PATH = BASE_DIR / "data" / "data_R.csv"
MODEL_PATH = BASE_DIR / "models" / "intent_model.pkl"

df = pd.read_csv(DATA_PATH, encoding="utf-8")

<<<<<<< HEAD
X = df["text"]
y = df["label"]

pipeline = Pipeline([
    (
        "tfidf",
        TfidfVectorizer(
            lowercase=True,
            ngram_range=(1, 2),
            max_features=5000
        )
    ),
    (
        "clf",
        LogisticRegression(
            max_iter=2000,
            class_weight="balanced"
=======
X = df["text"].astype(str)
y = df["label"]

features = FeatureUnion([

    (
        "word_tfidf",
        TfidfVectorizer(
            lowercase=True,
            analyzer="word",
            ngram_range=(1, 2),
            max_features=5000,
            sublinear_tf=True
        )
    ),

    (
        "char_tfidf",
        TfidfVectorizer(
            lowercase=True,
            analyzer="char_wb",
            ngram_range=(3, 5),
            max_features=10000,
            sublinear_tf=True
        )
    )
])

pipeline = Pipeline([

    ("features", features),

    (
        "clf",
        LogisticRegression(
            max_iter=3000,
            class_weight="balanced",
            C=2.0
>>>>>>> 6f7925b (hoan thien tinh nang)
        )
    )
])

pipeline.fit(X, y)

joblib.dump(pipeline, MODEL_PATH)

print("Model saved to:", MODEL_PATH)