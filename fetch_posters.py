import pandas as pd
import requests
import time

API_KEY = "b2e004535521ce8532a23d89e1bac653"
BASE_URL = "https://api.themoviedb.org/3/search/movie"
IMAGE_BASE = "https://image.tmdb.org/t/p/w500"

df = pd.read_csv("tmdb_5000_movies.csv")
titles = df['title'].tolist()
poster_urls = []

for title in titles:
    try:
        response = requests.get(BASE_URL, params={'api_key': API_KEY, 'query': title})
        data = response.json()
        if data['results']:
            path = data['results'][0]['poster_path']
            full_url = IMAGE_BASE + path if path else None
        else:
            full_url = None
        poster_urls.append(full_url)
        time.sleep(0.2)
    except:
        poster_urls.append(None)

df['image_url'] = poster_urls
df.to_csv("tmdb_5000_movies_with_images.csv", index=False)
print("✅ Done.")
