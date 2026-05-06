import os
import pandas as pd
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer

# -------------------------------
# Set your CSV path and output folder here
DATA_PATH = r"C:\Users\EliteBook\Desktop\AI\ai project\movie-recommender\backend\data\movies.csv"
OUTPUT_FOLDER = r"C:\Users\EliteBook\Desktop\AI\ai project\movie-recommender\backend\models"
# -------------------------------

def load_dataset(path):
    df = pd.read_csv(path)
    return df

def clean_text(x):
    if pd.isna(x):
        return ''
    return str(x)

def build_corpus(df, title_col='title', genres_col='genres'):
    df['title'] = df[title_col].fillna('').astype(str)
    df['genres'] = df[genres_col].fillna('').astype(str)
    corpus = (df['title'] + ' ' + df['genres']).apply(clean_text)
    return corpus

def train_tfidf(corpus, max_features=20000, ngram_range=(1,2)):
    vectorizer = TfidfVectorizer(stop_words='english', max_features=max_features, ngram_range=ngram_range)
    tfidf_matrix = vectorizer.fit_transform(corpus)
    return vectorizer, tfidf_matrix

def save_pickle(obj, path):
    with open(path, 'wb') as f:
        pickle.dump(obj, f)

if __name__ == '__main__':
    os.makedirs(OUTPUT_FOLDER, exist_ok=True)

    print('Loading dataset:', DATA_PATH)
    df = load_dataset(DATA_PATH)

    print('Building corpus...')
    corpus = build_corpus(df)

    print('Training TF-IDF...')
    vectorizer, tfidf_matrix = train_tfidf(corpus)

    print('Saving vectorizer and matrix...')
    save_pickle(vectorizer, os.path.join(OUTPUT_FOLDER, 'tfidf_vectorizer.pkl'))
    save_pickle(tfidf_matrix, os.path.join(OUTPUT_FOLDER, 'tfidf_matrix.pkl'))

    # Save metadata (titles) for lookup
    df[['movieId', 'title']].to_csv(os.path.join(OUTPUT_FOLDER, 'titles.csv'), index=False)

    print('Training complete. Files saved to', OUTPUT_FOLDER)
