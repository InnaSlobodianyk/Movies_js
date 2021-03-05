import { elements, calcDate, limitMovieTitle, renderPagination } from './base';
import { classNames } from "../globalClassNames";
import { imageUrl } from "../config";
import { renderGenresNames } from "./genreView";

export const renderImage = ( imageUrl, imagePath ) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `<img src="${imageUrl}${imagePath}" alt="movie image" class="trendcard__img">`;
    }
};

const renderMovie = ( movie, isFavorite ) => {
    const movieCardTmpl = document.getElementById(classNames.movieCardTemplateID).content.cloneNode(true);
    const image = renderImage(imageUrl, movie.poster_path);
    const links = movieCardTmpl.querySelectorAll(classNames.trendcardLinkClass);

    for (const link of links) {
        link.href = `/movie/#${movie.id}`;
    }

    movieCardTmpl.querySelector(classNames.trendcardClass).id = `trendcard-${movie.id}`;
    movieCardTmpl.querySelector(classNames.trendcardThumbClass).insertAdjacentHTML('afterbegin', image);
    movieCardTmpl.querySelector(classNames.trendcardRateClass).innerHTML = `<span>${movie.vote_average}</span>`;
    movieCardTmpl.querySelector(classNames.trendcardTutleClass).innerHTML = `${movie.title}`;
    movieCardTmpl.querySelector(classNames.trendcardDescriptionClass).querySelector('p').innerHTML = `${limitMovieTitle(movie.overview, 180)}`;
    movieCardTmpl.querySelector(classNames.trendcardBtnClass).href = `/movie/#${movie.id}`;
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

export const renderResultsTrends = ( movies, totalPages, page ) =>  {
    movies.forEach(el => renderMovie(el));
    renderPagination( totalPages, page );
};