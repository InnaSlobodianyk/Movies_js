import { classNames } from './globalClassNames';
import { elements, clearResults, clearResultsMovie } from './views/base';

import Movie from './models/Movie';
import Slider from './models/Slider';
import Trend from "./models/Trends";
import Search from './models/Search';

import { renderResults } from './views/sliderView';
import { renderResultsTrends }  from './views/trendsView';
import { getInput, clearInput, renderResultsSearch } from './views/searchView';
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

            const swiper = new Swiper(classNames.sliderContainerClass, {
                loop: true,
                autoplay: {
                    delay: 5000,
                },
                fadeEffect: {
                    crossFade: true
                },
                pagination: {
                    el: classNames.sliderPaginationClass,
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
            renderResultsTrends(state.trends.result, state.trends.totalPages, page);
        } catch (error) {
            console.log(error);
        }
    }
};

if(elements.pages) {
    elements.pages.addEventListener('click', e => {
        e.preventDefault();
        const button = e.target.closest(classNames.btnClass);
        if(button) {
            const goToPage = +button.dataset.goto;
            clearResults();
            controlTrends(goToPage);
        }
    });
}

/**
 * Search controller
 **/
const controlSearch = async (page) => {
    let query;

    if(elements.searchInput.value === '') {
        query = state.search.query;
    }else {
        query = getInput();
    }

    if(query) {
        state.search = new Search(query, page);
        clearInput();

        clearResults();
        elements.sectionHeading.innerHTML = `Search results "${query}"`;

        try {
            await state.search.getResults();
            renderResultsSearch(state.search.result, state.search.totalPages, page);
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
    await state.movie.getCredits();
    await state.movie.getSimilarMovies();
    await state.movie.getRecommendMovies();
    renderBackground(state.movie.backdropPath);
    renderResultsMovie(state.movie);

    if(document.querySelector(classNames.sliderClass)) {

        try {
            const swiper = new Swiper(classNames.sliderContainerClass, {
                loop: true,
                fadeEffect: {
                    crossFade: true
                },
                navigation: {
                    nextEl: classNames.sliderNextBtnClass,
                    prevEl: classNames.sliderPrevBtnClass,
                },
            });
        } catch(error) {
            console.log(error);
        }
    }

};

if(elements.pages) {
    elements.pages.addEventListener('click', e => {
        e.preventDefault();
        const button = e.target.closest(classNames.btnClass);
        if(button) {
            const goToPage = +button.dataset.goto;
            clearResults();
            if(goToPage && elements.moviesList.parentElement.classList.contains('search-results')) {
                controlSearch(goToPage);
            }
        }
    });
}

elements.searchForm.addEventListener('submit', e => {
    e.preventDefault();
    elements.moviesList.parentElement.classList.add('search-results');
    controlSearch(1);
});

const loadControllers = async () => {
    if(elements.sectionMovie) {
        const id = +window.location.hash.replace('#', '');
        await controlMovie(id);

        window.onhashchange = async () => {
            const idNew = window.location.hash.replace('#', '');
            clearResultsMovie();
            await controlMovie(idNew);
        };
    } else {
        await controlSlider(1);
        await controlTrends(1);
    }
};

window.addEventListener('load', loadControllers);