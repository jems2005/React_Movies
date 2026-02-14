export const getFavorites = () => {
    const favorites = localStorage.getItem('favorites');
    return favorites ? JSON.parse(favorites) : [];
};

export const addFavorite = (movie) => {
    const favorites = getFavorites();
    if (!favorites.find(fav => fav.id === movie.id)) {
        favorites.push(movie);
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }
};

export const removeFavorite = (movieId) => {
    const favorites = getFavorites();
    const updatedFavorites = favorites.filter(fav => fav.id !== movieId);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
};

export const isFavorite = (movieId) => {
    const favorites = getFavorites();
    return favorites.some(fav => fav.id === movieId);
};