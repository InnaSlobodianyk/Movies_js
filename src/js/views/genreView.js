import Genre from "../models/Genre";

const allGenres = new Genre();
allGenres.getAllGenres();

const renderGenres = genreNames => {
    let markup = '';

    for(let i = 0; i < genreNames.length; i++) {
        markup += `<li>${genreNames[i]}</li>`;
    }

    return markup;
};

export const renderGenresNames = movieGenres => {
    const genreNames = movieGenres.map(movieGenre => {
        for(let genre of allGenres.genres) {

            if(movieGenre === genre.id) {
                return genre.name;
            }

        }
    });

    return renderGenres(genreNames);
};