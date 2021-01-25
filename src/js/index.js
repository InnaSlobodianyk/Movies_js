import { classNames } from './globalClassNames';
import { elements, clearResults, clearResultsMovie, checkIsFavorite, checkMovies } from './views/base';

import Movie from './models/Movie';
import Slider from './models/Slider';
import Trend from "./models/Trends";
import Search from './models/Search';
import Favorites from './models/Favorites';

import { renderResults } from './views/sliderView';
import { renderResultsTrends }  from './views/trendsView';
import { getInput, clearInput, renderResultsSearch } from './views/searchView';
import { renderBackground, renderResultsMovie } from './views/movieView';
import { toggleFavoriteMenu, renderNumFavorites, renderResultsFavorites, renderPages } from './views/favoritesView';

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
const controlSlider = async ( page ) => {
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
const controlTrends = async ( page ) => {
    if(elements.moviesList) {
        state.trends = new Trend(page);

        try {
            await state.trends.getTrends();
            const trends = state.trends.result;
            renderResultsTrends(state.trends.result, state.trends.totalPages, page);

            trends.forEach(el => {
                if(el.id) {
                    checkIsFavorite(state.favorites.isFavorite(el.id), el.id);
                }
            });

            await controlFavorites();
        } catch (error) {
            console.log(error);
        }
    }
};

/**
 * Search controller
 **/
const controlSearch = async ( page ) => {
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
            const searchResults = state.search.result;
            renderResultsSearch(searchResults, state.search.totalPages, page);

            searchResults.forEach(el => {
                if(el.id) {
                    checkIsFavorite(state.favorites.isFavorite(el.id), el.id);
                }
            });

            controlFavorites();
        } catch(error) {
            console.log(error);
        }
    }
};

/**
 * Movie details controller
 **/
const controlMovie = async ( id ) => {
    state.movie = new Movie(id);
    await state.movie.getMovie();
    state.movie.getGenres();
    renderBackground(state.movie.backdropPath);
    renderResultsMovie(state.movie);
    checkIsFavorite(state.favorites.isFavorite(id), id);
    controlFavorites();

    if(elements.slider) {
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

/**
 * Favorite movies controller
 **/
const controlFavorites = ( id, page ) => {
    if(!state.favorites) state.favorites = new Favorites();

    if(!state.favorites.isFavorite(id) && state.search ) {
        checkMovies(state.search.result, id, state.favorites);

    } else if(!state.favorites.isFavorite(id) && state.trends) {
        checkMovies(state.trends.result, id, state.favorites);

    } else if(!state.favorites.isFavorite(id) && state.movie) {
        if(id !== undefined) {
            const newFavorite = state.favorites.addFavorite(
                id,
                state.movie.title,
                state.movie.overview,
                state.movie.releaseDate,
                state.movie.rate,
                state.movie.imagePath,
                state.movie.genres
            );

            checkIsFavorite(true, id);
        }

    } else if(!state.favorites.isFavorite(id) && state.favorites) {
        const res = renderPages(state.favorites.favorites);

        setTimeout(() => {
            renderResultsFavorites(res[page - 1], res.length, page);
        }, 500);

    } else {
        state.favorites.deleteFavorite(id);
        checkIsFavorite(false, id);
    }

    const numFavorites = state.favorites.getNumFavorites();

    toggleFavoriteMenu(numFavorites);
    renderNumFavorites(numFavorites);
};

if(elements.moviesList) {
    elements.moviesList.addEventListener('click', e => {
        const target = e.target;

        if (target.matches('.favorites-icon, .favorites-icon *')) {
            e.preventDefault();

            const id = parseInt(target.parentElement.dataset.hash);
            controlFavorites(id);
        }
    });
}

if(elements.content) {
    elements.content.addEventListener('click', e => {
        const target = e.target;

        if (target.matches('.favorites-icon, .favorites-icon *')) {
            e.preventDefault();

            const id = parseInt(target.parentElement.dataset.hash);

            controlFavorites(id);
        }
    });
}

if(elements.favoriteSection) {
    elements.favoriteSection.addEventListener('click', e => {
        const target = e.target;

        if (target.matches('.favorites-icon, .favorites-icon *')) {
            e.preventDefault();

            const id = parseInt(target.parentElement.dataset.hash);
            controlFavorites(id);
            window.location.reload();
        }
    });
}

if(elements.pages) {
    elements.pages.addEventListener('click', e => {
        e.preventDefault();
        const button = e.target.closest(classNames.btnClass);
        if(button) {
            const goToPage = +button.dataset.goto;
            clearResults();
            if(goToPage && elements.moviesList.parentElement.classList.contains('search-results')) {
                controlSearch(goToPage);
            } else if(goToPage && elements.moviesList.parentElement.classList.contains('section-favorites')) {
                controlFavorites(true, goToPage);
            } else {
                controlTrends(goToPage);
            }
        }
    });
}

if(elements.moviesList) {
    elements.searchForm.addEventListener('submit', e => {
        e.preventDefault();
        elements.moviesList.parentElement.classList.add('search-results');
        controlSearch(1);
    });
}

const loadControllers = async () => {
    state.favorites = new Favorites();

    // Restore favorites
    state.favorites.readStorage();

    // Toggle favorite menu button
    checkIsFavorite(state.favorites.getNumFavorites());

    if(elements.sectionMovie) {
        const id = +window.location.hash.replace('#', '');
        await controlMovie(id);

        window.onhashchange = async () => {
            const idNew = window.location.hash.replace('#', '');
            clearResultsMovie();
            await controlMovie(idNew);
        };

    } else if(document.querySelector(classNames.sectionFavoriteClass)) {
        await controlFavorites(true, 1);

    }  else {
        await controlSlider(1);
        await controlTrends(1);
        await controlFavorites();
    }
};

window.addEventListener('load', loadControllers);