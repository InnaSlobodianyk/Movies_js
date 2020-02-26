import Movie from './models/Movie';
import Search from './models/Search';

/**
 * Global state
 * - Search object
 * - Current movie object
 * - Trending movies list object
 * - Favorite movies
 */
const state = {};

/**
 * Movie details controller
 **/
const controlMovie = async (id) => {
    state.movie = new Movie(640);
    await state.movie.getMovie();
};

window.addEventListener('load', controlMovie);