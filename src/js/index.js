import { elements } from './views/base';
import Movie from './models/Movie';
import Slider from './models/Slider';

import { renderResults } from './views/sliderView';
import { renderBackground, renderResultsMovie } from './views/movieView';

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
    state.movie = new Movie(id);
    await state.movie.getMovie();
    state.movie.getGenres();
    renderBackground(state.movie.backdropPath);
    renderResultsMovie(state.movie);
};

const funcLoad = async () => {
    if(document.querySelector('.section-movie')) {
        const id = +window.location.hash.replace('#', '');
        await controlMovie(id);
    }else {
        controlSlider(1)
    }
};

window.addEventListener('load', funcLoad);