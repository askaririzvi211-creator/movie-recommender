import os
import pickle
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.metrics.pairwise import linear_kernel

# ----------------------------
# Initialize Flask
# ----------------------------
app = Flask(__name__)
CORS(app)  # allow all origins

# ----------------------------
# Paths to your models
# ----------------------------
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'models')
VEC_PATH = os.path.join(MODEL_DIR, 'tfidf_vectorizer.pkl')
MAT_PATH = os.path.join(MODEL_DIR, 'tfidf_matrix.pkl')
TITLES_PATH = os.path.join(MODEL_DIR, 'titles.csv')

# ----------------------------
# Load models
# ----------------------------
print('Loading model...')
with open(VEC_PATH, 'rb') as f:
    vectorizer = pickle.load(f)
with open(MAT_PATH, 'rb') as f:
    tfidf_matrix = pickle.load(f)

titles_df = pd.read_csv(TITLES_PATH)
indices = pd.Series(titles_df.index, index=titles_df['title'].str.lower())

print('Model loaded successfully.')


# ----------------------------
# Helper: get recommendations
# ----------------------------
def get_recommendations(title, topn=10):
    title_key = title.lower()
    if title_key not in indices:
        # Try fuzzy match: contains
        matches = [i for i, t in enumerate(titles_df['title']) if title_key in t.lower()]
        if matches:
            idx = matches[0]
        else:
            return []
    else:
        idx = indices[title_key]

    cosine_similarities = linear_kernel(tfidf_matrix[idx:idx+1], tfidf_matrix).flatten()
    related_docs_indices = cosine_similarities.argsort()[::-1]
    # Skip the first one because it is the movie itself
    related_docs_indices = related_docs_indices[related_docs_indices != idx]
    top_indices = related_docs_indices[:topn]

    results = []
    for i in top_indices:
        results.append({
            'title': titles_df.loc[i, 'title'],
            'score': float(cosine_similarities[i])
        })
    return results


# ----------------------------
# Routes
# ----------------------------
@app.route('/recommend')
def recommend():
    movie = request.args.get('movie', default='', type=str)
    topn = request.args.get('n', default=10, type=int)

    if not movie:
        return jsonify({'error': 'Missing `movie` query parameter. Use /recommend?movie=MovieName'}), 400

    recs = get_recommendations(movie, topn)
    if not recs:
        return jsonify({'error': f'Could not find movie matching "{movie}"'}), 404

    return jsonify({'query': movie, 'recommendations': recs})


@app.route('/movies')
def movies():
    query = request.args.get('q', default='', type=str).lower()
    if not query:
        return jsonify({'movies': []})

    # Case-insensitive search
    results = titles_df['title'][titles_df['title'].str.lower().str.contains(query)].tolist()
    return jsonify({'movies': results[:10]})  # top 10 matches

# ----------------------------
# Run app
# ----------------------------
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
