import { useState, useEffect } from "react";
import { addFavorite, removeFavorite, isFavorite } from "../services/api";

function MovieCard({ movie }) {
    const [isFav, setIsFav] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkFavorite = async () => {
            try {
                const result = await isFavorite(movie.id);
                setIsFav(result);
            } catch (error) {
                console.error("Error checking favorite:", error);
            } finally {
                setLoading(false);
            }
        };
        checkFavorite();
    }, [movie.id]);

    const onFavoriteClick = async () => {
        try {
            if (isFav) {
                await removeFavorite(movie.id);
                setIsFav(false);
            } else {
                await addFavorite(movie);
                setIsFav(true);
            }
        } catch (error) {
            console.error("Error toggling favorite:", error);
        }
    };

    // Handle poster path - use placeholder if no poster
    const getPosterUrl = (path) => {
        if (!path) {
            return 'https://via.placeholder.com/500x750?text=No+Poster';
        }
        if (path.startsWith('http')) {
            return path;
        }
        // Handle paths that start with / (like /q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg)
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        return `https://image.tmdb.org/t/p/w500${cleanPath}`;
    };

    const posterUrl = getPosterUrl(movie.poster_path);

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={posterUrl} alt={movie.title} />
                <div className="movie-overlay">
                    {loading ? (
                        <span className="loading-indicator">...</span>
                    ) : (
                        <button
                            className={`favorite-btn ${isFav ? 'active' : ''}`}
                            onClick={onFavoriteClick}
                        >
                            {isFav ? '❤️' : '🤍'}
                        </button>
                    )}
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    );
}

export default MovieCard;

