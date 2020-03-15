import { elements } from './views/base';
import Movie from './models/Movie';
import Slider from './models/Slider';
import Trend from "./models/Trends";

import { getDetailsMovie, renderResults } from './views/sliderView';
import * as trendsView from './views/trendsView';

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

const loadControllers = async () => {
    if(document.querySelector('.section-movie')) {
        const id = +window.location.hash.replace('#', '');
        await controlMovie(id);
    }else {
        await controlSlider(1);
        await controlTrends(1);
    }
};

window.addEventListener('load', loadControllers);