export default class Favorites {
    constructor() {
        this.favorites = [];
    }

    addFavorite(id, title, overview, releaseDate, rate, image, genres) {
        const favorite = {
            id,
            title,
            overview,
            releaseDate,
            rate,
            image,
            genres
        };
        this.favorites.push(favorite);
        this.persistData();

        return favorite;
    }

    deleteFavorite(id) {
        const index = this.favorites.findIndex(el => el.id === id);
        this.favorites.splice(index, 1);

        this.persistData();
    }

    isFavorite(id) {
        return this.favorites.findIndex(el => el.id === id) !== -1;
    }

    getNumFavorites() {
        return this.favorites.length;
    }

    persistData() {
        localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }

    readStorage() {
        const storage = JSON.parse(localStorage.getItem('favorites'));

        // Restoring favorites from the localStorage
        if (storage) this.favorites = storage;
    }
}