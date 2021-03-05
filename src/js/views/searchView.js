import { imageUrl } from '../config';
import { classNames } from "../globalClassNames";
import { elements, calcDate, limitMovieTitle, renderImage, renderPagination } from './base';
import { renderGenresNames } from "./genreView";

export const getInput = () => elements.searchInput.value;

export const clearInput = () => {
    elements.searchInput.value = '';
};

const renderMovie = ( movie, isFavorite ) => {
    const movieCardTmpl = document.getElementById(classNames.movieCardTemplateID).content.cloneNode(true);
    const image = renderImage(imageUrl, movie.poster_path);
    const links = movieCardTmpl.querySelectorAll(classNames.trendcardLinkClass);

    for (const link of links) {
        link.href = `../movie/#${movie.id}`;
    }

    movieCardTmpl.querySelector(classNames.trendcardClass).id = `trendcard-${movie.id}`;
    movieCardTmpl.querySelector(classNames.trendcardThumbClass).insertAdjacentHTML('afterbegin', image);
    movieCardTmpl.querySelector(classNames.trendcardRateClass).innerHTML = `<span>${movie.vote_average}</span>`;
    movieCardTmpl.querySelector(classNames.trendcardTutleClass).innerHTML = `${movie.title}`;
    movieCardTmpl.querySelector(classNames.trendcardDescriptionClass).querySelector('p').innerHTML = `${limitMovieTitle(movie.overview, 180)}`;
    movieCardTmpl.querySelector(classNames.trendcardBtnClass).href = `../movie/#${movie.id}`;
    movieCardTmpl.querySelector(classNames.trendcardTitleCroppedClass).innerHTML = `${limitMovieTitle(movie.title)}`;
    movieCardTmpl.querySelector(classNames.trendcardDateClass).innerHTML = `${calcDate(movie.release_date)}`;
    movieCardTmpl.querySelector(classNames.trendcardIconClass).dataset.hash = `${movie.id}`;
    movieCardTmpl.querySelector(classNames.genresClass).innerHTML = `${renderGenresNames(movie.genre_ids)}`;

    if(isFavorite) {
        movieCardTmpl.querySelector(classNames.trendcardFavoriteIconClass).classList.add(classNames.bookmark);
    } else {
        movieCardTmpl.querySelector(classNames.trendcardFavoriteIconClass).classList.add(classNames.bookmarkO);
    }

    elements.moviesList.appendChild(movieCardTmpl);
};

export const renderResultsSearch = (movies, totalPages, page) =>  {
    movies.forEach(el => renderMovie(el));
    renderPagination(totalPages, page);
};