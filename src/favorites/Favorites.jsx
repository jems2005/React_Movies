import { useState } from "react";
import MovieCard from "../components/MovieCard";
import { getFavorites } from "../utils/favorites";
import "../css/Favorites.css";

function Favorite(){
    const [favorites] = useState(getFavorites());

    return(
        <div className="favorites">
            <h1>Favorite Movies</h1>
            {favorites.length === 0 ? (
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
    )
}
export default Favorite;
