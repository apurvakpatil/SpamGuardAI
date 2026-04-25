from flask import Flask, request, jsonify
import pickle
import sqlite3

def init_db():
    try:
        conn = sqlite3.connect('spam_history.db')
        c = conn.cursor()
        c.execute('''
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id TEXT,
                message TEXT,
                result TEXT,
                confidence REAL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        conn.commit()
        conn.close()
    except Exception as e:
        print("DB Init Error:", e)

init_db()

from flask_cors import CORS

import re
import nltk
import numpy as np
nltk.download('punkt')
nltk.download('stopwords')
nltk.download('wordnet')

from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

stop_words = set(stopwords.words('english'))
lemmatizer = WordNetLemmatizer()

def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-z\s]', '', text)
    words = nltk.word_tokenize(text)
    words = [lemmatizer.lemmatize(w) for w in words if w not in stop_words]
    return ' '.join(words)

app = Flask(__name__) 
CORS(app)

# Load model and vectorizer
model = pickle.load(open("spam_model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    message = data["message"]
    user_id = data.get("user_id", "anonymous")

    # Transform input
    cleaned = preprocess_text(message)
    transformed = vectorizer.transform([cleaned])

    # Predict
#     prediction = model.predict(transformed)[0]
#     prob = model.predict_proba(transformed)[0][1]

#     result = "Spam" if prediction == 1 else "Not Spam"

#     return jsonify({
#     "result": result,
#     "confidence": float(prob)
# })
    prediction = model.predict(transformed)[0]
    decision_score = model.decision_function(transformed)[0]
    confidence = 1 / (1 + np.exp(-decision_score))

    result = "Spam" if prediction == 1 else "Not Spam"

    # Save to history DB safely
    try:
        conn = sqlite3.connect('spam_history.db')
        c = conn.cursor()
        c.execute('''
            INSERT INTO history (user_id, message, result, confidence)
            VALUES (?, ?, ?, ?)
        ''', (user_id, message, result, float(confidence)))
        conn.commit()
        conn.close()
    except Exception as e:
        print("DB Insert Error:", e)

    return jsonify({
    "result": result,
    "confidence": float(confidence)
})

@app.route("/history/<user_id>", methods=["GET"])
def get_history(user_id):
    try:
        conn = sqlite3.connect('spam_history.db')
        conn.row_factory = sqlite3.Row
        c = conn.cursor()
        c.execute('SELECT * FROM history WHERE user_id = ? ORDER BY created_at DESC', (user_id,))
        rows = c.fetchall()
        conn.close()
        
        history = []
        for row in rows:
            history.append({
                "id": row["id"],
                "message": row["message"],
                "result": row["result"],
                "confidence": row["confidence"],
                "created_at": row["created_at"]
            })
        return jsonify(history)
    except Exception as e:
        print("DB Fetch Error:", e)
        return jsonify([])

if __name__ == "__main__":
    app.run(debug=True)