import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { getFavorites } from "../services/api";

function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadFavorites = async () => {
            try {
                const favs = await getFavorites();
                setFavorites(favs);
            } catch (error) {
                console.error("Error loading favorites:", error);
            } finally {
                setLoading(false);
            }
        };
        loadFavorites();
    }, []);

    // Refresh favorites when component mounts
    useEffect(() => {
        const interval = setInterval(async () => {
            const favs = await getFavorites();
            setFavorites(favs);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="favorites">
            <h1>Favorite Movies</h1>
            {loading ? (
                <div className="loading">Loading favorites...</div>
            ) : favorites.length === 0 ? (
                <div className="favorite-empty">
                    <p>No favorite movies yet. Add some from the home page!</p>
                </div>
            ) : (
                <div className="movies-grid">
                    {favorites.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Favorites;

