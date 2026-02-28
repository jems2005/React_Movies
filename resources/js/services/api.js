import axios from 'axios';

const API_URL = '/api';

// Get all movies (popular)
export const getPopularMovies = async() => {
    try {
        const response = await axios.get(`${API_URL}/movies`);
        return response.data;
    } catch (error) {
        console.error('Error fetching popular movies:', error);
        throw error;
    }
};

// Search movies
export const searchMovies = async(query) => {
    try {
        const response = await axios.get(`${API_URL}/movies/search`, {
            params: { q: query }
        });
        return response.data;
    } catch (error) {
        console.error('Error searching movies:', error);
        throw error;
    }
};

// Get favorite movies
export const getFavorites = async() => {
    try {
        const response = await axios.get(`${API_URL}/movies/favorites`);
        return response.data;
    } catch (error) {
        console.error('Error fetching favorites:', error);
        // Fallback to localStorage
        const favorites = localStorage.getItem('favorites');
        return favorites ? JSON.parse(favorites) : [];
    }
};

// Add to favorites
export const addFavorite = async(movie) => {
    try {
        // First check if movie exists in database, if not add it
        const movies = await getPopularMovies();
        let movieId = movie.id;

        // If movie is not in database (has string id), we need to add it
        const existingMovie = movies.find(m => m.id === movie.id || m.id === movieId);

        if (!existingMovie && typeof movie.id === 'string') {
            // Movie from localStorage - try to find by title
            const movieByTitle = movies.find(m => m.title === movie.title);
            if (movieByTitle) {
                movieId = movieByTitle.id;
            }
        }

        if (typeof movieId === 'number') {
            await axios.post(`${API_URL}/movies/favorites`, { movie_id: movieId });
        }

        // Also save to localStorage as backup
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        if (!favorites.find(f => f.id === movie.id)) {
            favorites.push(movie);
            localStorage.setItem('favorites', JSON.stringify(favorites));
        }

        return true;
    } catch (error) {
        console.error('Error adding favorite:', error);
        // Fallback to localStorage
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        if (!favorites.find(f => f.id === movie.id)) {
            favorites.push(movie);
            localStorage.setItem('favorites', JSON.stringify(favorites));
        }
        return false;
    }
};

// Remove from favorites
export const removeFavorite = async(movieId) => {
    try {
        await axios.delete(`${API_URL}/movies/favorites/${movieId}`);

        // Also remove from localStorage
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        const updatedFavorites = favorites.filter(f => f.id !== movieId && f.id !== parseInt(movieId));
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));

        return true;
    } catch (error) {
        console.error('Error removing favorite:', error);
        // Fallback to localStorage
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        const updatedFavorites = favorites.filter(f => f.id !== movieId && f.id !== parseInt(movieId));
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        return false;
    }
};

// Check if movie is favorite
export const isFavorite = async(movieId) => {
    try {
        const response = await axios.get(`${API_URL}/movies/${movieId}/is-favorite`);
        return response.data.is_favorite;
    } catch (error) {
        // Fallback to localStorage
        const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        return favorites.some(f => f.id === movieId || f.id === parseInt(movieId));
    }
};
