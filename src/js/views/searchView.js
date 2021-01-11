import { imageUrl } from '../config';
import { elements, calcDate, limitMovieTitle, renderImage, renderPagination } from './base';

import { renderGenresNames } from "./genreView";

export const getInput = () => elements.searchInput.value;

export const clearInput = () => {
    elements.searchInput.value = '';
};

const renderMovie = ( movie, isFavorite ) => {
    const movieCardTmpl = document.getElementById('movie-card-template').content.cloneNode(true);
    const image = renderImage(imageUrl, movie.poster_path);
    const links = movieCardTmpl.querySelectorAll('.trendcard-permalink');

    for (const link of links) {
        link.href = `movie.html?#${movie.id}`;
    }

    movieCardTmpl.querySelector('.trendcard').id = `trendcard-${movie.id}`;
    movieCardTmpl.querySelector('.trendcard-thumb').insertAdjacentHTML('afterbegin', image);
    movieCardTmpl.querySelector('.trendcard-rating').innerHTML = `<span>${movie.vote_average}</span>`;
    movieCardTmpl.querySelector('.trendcard-title').innerHTML = `${movie.title}`;
    movieCardTmpl.querySelector('.trendcard-description-content p').innerHTML = `${limitMovieTitle(movie.overview, 180)}`;
    movieCardTmpl.querySelector('.trendcard-btn').href = `movie.html?#${movie.id}`;
    movieCardTmpl.querySelector('.trendcard-title-cropped').innerHTML = `${limitMovieTitle(movie.title)}`;
    movieCardTmpl.querySelector('.trendcard-release').innerHTML = `${calcDate(movie.release_date)}`;
    movieCardTmpl.querySelector('.trendcard-icon').dataset.hash = `${movie.id}`;
    movieCardTmpl.querySelector('.genres').innerHTML = `${renderGenresNames(movie.genre_ids)}`;

    if(isFavorite) {
        movieCardTmpl.querySelector('.trendcard-icon .fa').classList.add('fa-bookmark');
    } else {
        movieCardTmpl.querySelector('.trendcard-icon .fa').classList.add('fa-bookmark-o');
    }

    elements.moviesList.appendChild(movieCardTmpl);
};

export const renderResultsSearch = (movies, totalPages, page, isFavorite) =>  {
    movies.forEach(el => renderMovie(el));
    renderPagination(totalPages, page);
};