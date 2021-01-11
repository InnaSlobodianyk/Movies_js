import { calcDate, elements, limitMovieTitle, renderPagination } from './base';
import { imageUrl } from "../config";
import { renderImage } from "./trendsView";
import { renderGenresNames } from "./genreView";
// export const toggleFavoriteBtn = ( isFavorite, id ) => {
//     const iconString = isFavorite ? 'fa-bookmark' : 'fa-bookmark-o';
//     const movieCard = document.getElementById(`trendcard-${id}`);
//
//     if(movieCard) {
//         movieCard.querySelector('.favorites-icon .fa').setAttribute('class', `fa ${iconString}`);
//     }
// };

export const deleteFavorite = id => {

};

export const toggleFavoriteMenu = numFavorites => {
    document.querySelector('.header-menu__num').style.visibility = numFavorites > 0 ? 'visible' : 'hidden';
};

export const renderNumFavorites = numFavorites => {
    console.log('numFavorites: ' + numFavorites);
    document.querySelector('.header-menu__num').innerHTML = `${numFavorites}`;
};

export const renderFavorite = ( favorite, isFavorite ) => {
    const favoriteCardTmpl = document.getElementById('movie-card-template').content.cloneNode(true);
    const image = renderImage(imageUrl, favorite.image);
    const links = favoriteCardTmpl.querySelectorAll('.trendcard-permalink');

    for (const link of links) {
        link.href = `movie.html?#${favorite.id}`;
    }

    favoriteCardTmpl.querySelector('.trendcard').id = `trendcard-${favorite.id}`;
    favoriteCardTmpl.querySelector('.trendcard-thumb').insertAdjacentHTML('afterbegin', image);
    favoriteCardTmpl.querySelector('.trendcard-rating').innerHTML = `<span>${favorite.rate}</span>`;
    favoriteCardTmpl.querySelector('.trendcard-title').innerHTML = `${favorite.title}`;
    favoriteCardTmpl.querySelector('.trendcard-description-content p').innerHTML = `${limitMovieTitle(favorite.overview, 180)}`;
    favoriteCardTmpl.querySelector('.trendcard-btn').href = `movie.html?#${favorite.id}`;
    favoriteCardTmpl.querySelector('.trendcard-title-cropped').innerHTML = `${limitMovieTitle(favorite.title)}`;
    favoriteCardTmpl.querySelector('.trendcard-release').innerHTML = `${calcDate(favorite.releaseDate)}`;
    favoriteCardTmpl.querySelector('.trendcard-icon').dataset.hash = `${favorite.id}`;
    favoriteCardTmpl.querySelector('.genres').innerHTML = `${renderGenresNames(favorite.genres)}`;
    favoriteCardTmpl.querySelector('.trendcard-icon .fa').classList.add('fa-bookmark');

    elements.moviesList.appendChild(favoriteCardTmpl);
};

export const renderResultsFavorites = ( moviesFav, totalPages, page, isFavorite ) =>  {
    moviesFav.forEach(el => {
        console.log(el);
        renderFavorite(el);
    });
    // renderPagination(totalPages, page);
};
