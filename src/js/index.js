import { elements } from './views/base';
import Movie from './models/Movie';
import Trend from "./models/Trends";

import * as trendsView from './views/trendsView';

/**
 * Global state
 * - Search object
 * - Current movie object
 * - Trending movies list object
 * - Favorite movies
 */
const state = {};

/**
 * Trending controller
 **/
const controlTrends = async(page) => {
    if(elements.moviesList) {
        state.trends = new Trend(page);

        try {
            await state.trends.getTrends();
            trendsView.renderResults(state.trends.result);
            trendsView.getDetailsMovie(state.trends.result);
        } catch (error) {
            console.log(error);
        }
    }
};

/**
 * Movie details controller
 **/
const controlMovie = async (id) => {
    state.movie = new Movie(640);
    await state.movie.getMovie();
};

window.addEventListener('load', controlTrends(1));