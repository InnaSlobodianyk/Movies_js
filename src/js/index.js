import { elements, clearResults } from './views/base';
import Movie from './models/Movie';
import Slider from './models/Slider';
import Search from './models/Search';

import { getDetailsMovie, renderResults } from './views/sliderView';
import * as searchView from './views/searchView';

import Swiper from '../../node_modules/swiper/js/swiper.min';

/**
 * Global state
 * - Search object
 * - Current movie object
 * - Trending movies list object
 * - Favorite movies
 */
const state = {};

/**
 * Slider controller
 **/
const controlSlider = async (page) => {
    if(elements.slider) {
        state.slider = new Slider(page);

        try {
            await state.slider.getPopulars();
            renderResults(state.slider.result);

            const swiper = new Swiper('.swiper-container', {
                loop: true,
                autoplay: {
                    delay: 5000,
                },
                fadeEffect: {
                    crossFade: true
                },
                pagination: {
                    el: '.swiper-pagination',
                    type: 'bullets',
                },
            });
        } catch(error) {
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

window.addEventListener('load', controlSlider(1));
/**
 * Search controller
 **/
const controlSearch = async (page) => {
    let query;

    if(elements.searchInput.value === '') {
        query = state.search.query;
    }else {
        query = searchView.getInput();
    }

    if(query) {
        state.search = new Search(query, page);
        searchView.clearInput();

        clearResults();
        elements.sectionHeading.innerHTML = `Search results "${query}"`;

        try {
            await state.search.getResults();

            searchView.renderResults(state.search.result);
            searchView.getDetailsMovie(state.search.result);
        } catch(error) {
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

window.addEventListener('load', controlMovie);

elements.searchForm.addEventListener('submit', e => {
    e.preventDefault();
    elements.moviesList.parentElement.classList.add('search-results');
    controlSearch(1);
});