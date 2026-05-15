
from flask import Flask, render_template, jsonify, request
import json
from datetime import datetime

app = Flask(__name__)

# Static movie data
MOVIES = [
    {
        "id": 1,
        "title": "Inception",
        "year": 2010,
        "genre": "Sci-Fi/Thriller",
        "duration": "148 min",
        "director": "Christopher Nolan",
        "cast": ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
        "description": "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        "rating": 8.8,
        "poster_url": "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uc4.jpg",
        "trailer_url": "https://www.youtube.com/embed/YoHD9XEInc0",
        "price": 12.99
    },
    {
        "id": 2,
        "title": "The Dark Knight",
        "year": 2008,
        "genre": "Action/Crime",
        "duration": "152 min",
        "director": "Christopher Nolan",
        "cast": ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
        "description": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        "rating": 9.0,
        "poster_url": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        "trailer_url": "https://www.youtube.com/embed/EXeTwQWrcwY",
        "price": 11.99
    },
    {
        "id": 3,
        "title": "Interstellar",
        "year": 2014,
        "genre": "Sci-Fi/Drama",
        "duration": "169 min",
        "director": "Christopher Nolan",
        "cast": ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        "description": "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        "rating": 8.6,
        "poster_url": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        "trailer_url": "https://www.youtube.com/embed/zSWdZVtXT7E",
        "price": 13.99
    },
    {
        "id": 4,
        "title": "The Matrix",
        "year": 1999,
        "genre": "Sci-Fi/Action",
        "duration": "136 min",
        "director": "Lana Wachowski, Lilly Wachowski",
        "cast": ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
        "description": "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        "rating": 8.7,
        "poster_url": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        "trailer_url": "https://www.youtube.com/embed/vKQi3bBA1y8",
        "price": 10.99
    },
    {
        "id": 5,
        "title": "Pulp Fiction",
        "year": 1994,
        "genre": "Crime/Drama",
        "duration": "154 min",
        "director": "Quentin Tarantino",
        "cast": ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
        "description": "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        "rating": 8.9,
        "poster_url": "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        "trailer_url": "https://www.youtube.com/embed/s7EdQ4FqbhY",
        "price": 11.49
    },
    {
        "id": 6,
        "title": "The Shawshank Redemption",
        "year": 1994,
        "genre": "Drama",
        "duration": "142 min",
        "director": "Frank Darabont",
        "cast": ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
        "description": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        "rating": 9.3,
        "poster_url": "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
        "trailer_url": "https://www.youtube.com/embed/6hB3S9bIaco",
        "price": 10.99
    },
    {
        "id": 7,
        "title": "Forrest Gump",
        "year": 1994,
        "genre": "Drama/Romance",
        "duration": "142 min",
        "director": "Robert Zemeckis",
        "cast": ["Tom Hanks", "Robin Wright", "Gary Sinise"],
        "description": "The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate, and other history unfold through the perspective of an Alabama man with an IQ of 75.",
        "rating": 8.8,
        "poster_url": "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
        "trailer_url": "https://www.youtube.com/embed/bLvqoHBqjgI",
        "price": 11.99
    },
    {
        "id": 8,
        "title": "Fight Club",
        "year": 1999,
        "genre": "Drama",
        "duration": "139 min",
        "director": "David Fincher",
        "cast": ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"],
        "description": "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
        "rating": 8.8,
        "poster_url": "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        "trailer_url": "https://www.youtube.com/embed/qtRKdVHc-cE",
        "price": 10.99
    }
]

# Showtimes data
SHOWTIMES = [
    {"time": "10:00 AM", "type": "Morning"},
    {"time": "1:00 PM", "type": "Matinee"},
    {"time": "4:00 PM", "type": "Evening"},
    {"time": "7:00 PM", "type": "Prime"},
    {"time": "10:00 PM", "type": "Late Night"}
]

@app.route('/')
def index():
    """Home page with all movies"""
    return render_template('index.html', movies=MOVIES, showtimes=SHOWTIMES)

@app.route('/api/movies')
def get_movies():
    """API endpoint to get all movies"""
    return jsonify(MOVIES)

@app.route('/api/movie/<int:movie_id>')
def get_movie(movie_id):
    """API endpoint to get a specific movie"""
    movie = next((m for m in MOVIES if m["id"] == movie_id), None)
    if movie:
        return jsonify(movie)
    return jsonify({"error": "Movie not found"}), 404

@app.route('/api/search')
def search_movies():
    """API endpoint to search movies"""
    query = request.args.get('q', '').lower()
    if not query:
        return jsonify(MOVIES)
    
    filtered_movies = [
        movie for movie in MOVIES 
        if query in movie['title'].lower() or 
           query in movie['genre'].lower() or
           query in movie['director'].lower()
    ]
    return jsonify(filtered_movies)

@app.route('/api/movies/genre/<genre>')
def get_movies_by_genre(genre):
    """API endpoint to get movies by genre"""
    filtered_movies = [
        movie for movie in MOVIES 
        if genre.lower() in movie['genre'].lower()
    ]
    return jsonify(filtered_movies)

@app.route('/api/movies/year/<int:year>')
def get_movies_by_year(year):
    """API endpoint to get movies by year"""
    filtered_movies = [movie for movie in MOVIES if movie['year'] == year]
    return jsonify(filtered_movies)

@app.errorhandler(404)
def not_found(error):
    """404 error handler"""
    return render_template('index.html', movies=MOVIES, showtimes=SHOWTIMES, error="Page not found"), 404

@app.errorhandler(500)
def internal_error(error):
    """500 error handler"""
    return render_template('index.html', movies=MOVIES, showtimes=SHOWTIMES, error="Internal server error"), 500
if __name__ == '__main__':
        app.run(host='0.0.0.0', port=5000, debug=False)
