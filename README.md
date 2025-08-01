# 🎬 Movie Recommendation System

A content-based movie recommendation system built using **Python**, **Flask**, and **JavaScript**, based on the TMDB 5000 movies dataset.

---

## 🚀 Features

- 🔍 Search for a movie you like
- 🧠 Get 5 similar movie recommendations
- 📄 Displays:
  - Movie Title
  - Genres
  - Short Overview (Plot Summary)

---

## 🛠️ Tech Stack

| Frontend      | Backend       | ML / Data   |
|---------------|---------------|-------------|
| HTML, CSS, JS | Flask (Python)| Scikit-learn, Pandas |

---

## 📦 Dataset

This project uses the [TMDB 5000 Movies Dataset](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata) from Kaggle:
- `tmdb_5000_movies.csv`
- `tmdb_5000_credits.csv`

---

## ⚙️ How It Works

1. Combines movie metadata (genres, keywords, cast, crew, overview)
2. Uses **CountVectorizer** and **Cosine Similarity** to find similar movies
3. Recommends top 5 movies based on content similarity

---

## ▶️ How to Run Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/movie-recommendation.git
   cd movie-recommendation
