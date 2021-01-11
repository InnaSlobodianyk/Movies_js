import { classNames } from './globalClassNames';
import { elements, clearResults, clearResultsMovie, checkIsFavorite } from './views/base';

import Movie from './models/Movie';
import Slider from './models/Slider';
import Trend from "./models/Trends";
import Search from './models/Search';
import Favorites from './models/Favorites';

import { renderResults } from './views/sliderView';
import { renderResultsTrends }  from './views/trendsView';
import { getInput, clearInput, renderResultsSearch } from './views/searchView';
import { renderBackground, renderResultsMovie } from './views/movieView';
import { toggleFavoriteMenu, renderNumFavorites, renderResultsFavorites } from './views/favoritesView';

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
            const trends = state.trends.result;
            renderResultsTrends(state.trends.result, state.trends.totalPages, page);

            trends.forEach(el => {
                if(el.id) {
                    checkIsFavorite(state.favorites.isFavorite(el.id), el.id);
                }
            });

            controlFavorites();
        } catch (error) {
            console.log(error);
        }
    }
};

// if(elements.pages) {
//     elements.pages.addEventListener('click', e => {
//         e.preventDefault();
//         const button = e.target.closest(classNames.btnClass);
//         if(button) {
//             const goToPage = +button.dataset.goto;
//             clearResults();
//             controlTrends(goToPage);
//         }
//     });
// }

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
const controlMovie = async (id) => {
    state.movie = new Movie(id);
    await state.movie.getMovie();
    state.movie.getGenres();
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

    // checkIsFavorite(state.favorites.isFavorite(id), id);

};

/**
 * Favorite movies controller
 **/
const controlFavorites = (id) => {
    if(!state.favorites) state.favorites = new Favorites();

    if(!state.favorites.isFavorite(id) && state.trends) {
        console.log(state.trends.result);
        console.log('55');
        const res = state.trends.result;
        const idx = parseInt(res.findIndex(el => el.id === id));

        res.forEach(el => {
            if(el.id) {
                checkIsFavorite(state.favorites.isFavorite(el.id), el.id);
            }
        });

        if(idx !== -1) {
            const newFavorite = state.favorites.addFavorite(
                id,
                res[idx].title,
                res[idx].release_date,
                res[idx].vote_average,
                res[idx].poster_path,
                res[idx].overview,
                res[idx].genre_ids
            );
        }
        console.log('1');
        checkIsFavorite(true, id);
        console.log(state.favorites);

    } else if(!state.favorites.isFavorite(id) && !state.trends) {
       console.log('888');
        renderResultsFavorites(state.favorites.favorites);
    } else {
        console.log('2');
        state.favorites.deleteFavorite(id);
        checkIsFavorite(false, id);
        console.log(state.favorites);
    }

    const numFavorites = state.favorites.getNumFavorites();

    toggleFavoriteMenu(numFavorites);
    renderNumFavorites(numFavorites);
};

// Restore favorites on page load
window.addEventListener('load', () => {
    state.favorites = new Favorites();

    // Restore favorites
    state.favorites.readStorage();
    console.log(state.favorites);

    // Toggle favorite menu button
    // favoritesView.toggleLikeMenu(state.favorites.getNumLikes());
     checkIsFavorite(state.favorites.getNumFavorites());

    // Render the existing likes
    // state.favorites.favorites.forEach(favorite => favoritesView.renderFavorite(favorite));

});

if(elements.moviesList) {
    elements.moviesList.addEventListener('click', e => {
        if (e.target.matches('.favorites-icon, .favorites-icon *')) {
            e.preventDefault();
            const target = e.target;
            const id = parseInt(target.parentElement.dataset.hash);

            controlFavorites(id);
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
            } else {
                controlTrends(goToPage);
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
        await controlFavorites();
    } else if(document.querySelector('.section-favorites')) {
        await controlFavorites();
    }  else {
        await controlSlider(1);
        await controlTrends(1);
        await controlFavorites();
    }
};

window.addEventListener('load', loadControllers);