import { calcDate, elements, limitMovieTitle, renderPagination } from './base';
import { imageUrl } from "../config";
import { renderImage } from "./trendsView";
import { renderGenresNames } from "./genreView";
import { classNames } from "../globalClassNames";

export const toggleFavoriteMenu = numFavorites => {
    document.querySelector(classNames.headerFavoriteNumClass).style.visibility = numFavorites > 0 ? 'visible' : 'hidden';
};

export const renderNumFavorites = numFavorites => {
    document.querySelector(classNames.headerFavoriteNumClass).innerHTML = `${numFavorites}`;
};

export const renderFavorite = favorite => {
    const favoriteCardTmplEl = elements.movieCardTemplateID;

    if(favoriteCardTmplEl) {
        const favoriteCardTmpl = favoriteCardTmplEl.content.cloneNode(true);
        const image = renderImage(imageUrl, favorite.image);
        const links = favoriteCardTmpl.querySelectorAll(classNames.trendcardLinkClass);

        for (const link of links) {
            link.href = `/movie/#${favorite.id}`;
        }

        favoriteCardTmpl.querySelector(classNames.trendcardClass).id = `trendcard-${favorite.id}`;
        favoriteCardTmpl.querySelector(classNames.trendcardThumbClass).insertAdjacentHTML('afterbegin', image);
        favoriteCardTmpl.querySelector(classNames.trendcardRateClass).innerHTML = `<span>${favorite.rate}</span>`;
        favoriteCardTmpl.querySelector(classNames.trendcardTutleClass).innerHTML = `${favorite.title}`;
        favoriteCardTmpl.querySelector(classNames.trendcardDescriptionClass).querySelector('p').innerHTML = `${limitMovieTitle(favorite.overview, 180)}`;
        favoriteCardTmpl.querySelector(classNames.trendcardBtnClass).href = `/movie/#${favorite.id}`;
        favoriteCardTmpl.querySelector(classNames.trendcardTitleCroppedClass).innerHTML = `${limitMovieTitle(favorite.title)}`;
        favoriteCardTmpl.querySelector(classNames.trendcardDateClass).innerHTML = `${calcDate(favorite.releaseDate)}`;
        favoriteCardTmpl.querySelector(classNames.trendcardIconClass).dataset.hash = `${favorite.id}`;
        favoriteCardTmpl.querySelector(classNames.genresClass).innerHTML = `${renderGenresNames(favorite.genres)}`;
        favoriteCardTmpl.querySelector(classNames.trendcardFavoriteIconClass).classList.add(classNames.bookmark);

        elements.moviesList.appendChild(favoriteCardTmpl);
    }
};

export const renderPages = ( moviesArr ) => {
    let itemsNumber = 20;
    let moviesArrNew = [];

    for (let i = 0; i < Math.ceil(moviesArr.length/itemsNumber); i++){
        moviesArrNew[i] = moviesArr.slice((i*itemsNumber), (i*itemsNumber) + itemsNumber);
    }

    return moviesArrNew;
};

export const renderResultsFavorites = ( moviesFav, totalPages, page ) =>  {
    if(moviesFav) {
        moviesFav.forEach(el => {
            renderFavorite(el);
        });
    }

    renderPagination( totalPages, page );
};