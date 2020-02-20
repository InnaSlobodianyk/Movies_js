import { elements } from './views/base';
import Movie from './models/Movie';
import Slider from './models/Slider';

import * as sliderView from './views/sliderView';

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
            sliderView.renderResults(state.slider.result);
            sliderView.getDetailsMovie(state.slider.result);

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