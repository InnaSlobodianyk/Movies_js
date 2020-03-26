import { elements, calcDate, calcRatingWidth } from "./base";
import { imageUrl } from "../config";

const imageFullUrl = (imageUrl, imagePath) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `${imageUrl+imagePath}`;
    }
};

export const renderBackground = backdropPath => {
    elements.sectionMovie.style.backgroundImage = `url(${imageFullUrl(imageUrl, backdropPath)}`;
};

const renderPoster = movie => {
    const markup = `
                    <figure>
                        <img src="${imageFullUrl(imageUrl,movie.imagePath)}" alt="${movie.title}" class="movie-review-img">
                    </figure>
    `;
    elements.poster.insertAdjacentHTML('beforeend', markup);
};

export const renderGenres = genres => {
    genres.forEach(el => {
        const markup = `<li class="movie-review-genres-item">${el}</li>`;
        document.querySelector('.movie-review-genres').insertAdjacentHTML('beforeend', markup);
    });
};

const renderRes = array => {
    let namesArray = [];
    array.forEach(el => {
        namesArray.push(el.name);
    });

    return namesArray.join(', ');
};

const changeFormat = sum => {
    return sum.toLocaleString().replace(/,/g, " ");
};

// Type 'base' or 'active'
const renderStarIcons = (type) => {
    let markup = '';

    for(let i = 1; i <= 10; i++) {
        if(type === 'base') {
            markup += `<i class="fa fa-star-o"></i>`;
        }else {
            markup += `<i class="fa fa-star"></i>`;
        }
    }

    return markup;
};

const renderContent = movie => {
    const movieReviewTmpl = document.getElementById('movie-review-template').content.cloneNode(true);
    const ratingActive = movieReviewTmpl.querySelector('.rating-active');

    movieReviewTmpl.querySelector('.movie-review-title').innerHTML = `<span>${movie.title}</span>`;
    movieReviewTmpl.querySelector('.rating-base').innerHTML = `${renderStarIcons('base')}`;
    ratingActive.style.width = `${calcRatingWidth(movie.rate)}`;
    ratingActive.innerHTML = `${renderStarIcons('active')}`;
    movieReviewTmpl.querySelector('.rate').innerHTML = `${movie.rate}`;
    movieReviewTmpl.querySelector('.movie-review-release').innerHTML = `${calcDate(movie.releaseDate)}`;
    movieReviewTmpl.querySelector('.movie-review-country-desc').innerHTML = `${renderRes(movie.countries)}`;
    movieReviewTmpl.querySelector('.movie-review-slogan-desc').innerHTML = `${movie.tagline}`;
    movieReviewTmpl.querySelector('.runtime').innerHTML = `<span>${movie.calcRuntime()}</span>`;
    movieReviewTmpl.querySelector('.movie-review-budget-desc').innerHTML = `$ ${changeFormat(movie.budget)}`;
    movieReviewTmpl.querySelector('.movie-review-homepage-desc').innerHTML = `<a href="${movie.homepage}">${movie.homepage}</a>`;
    movieReviewTmpl.querySelector('.movie-review-company-desc').innerHTML = `${renderRes(movie.companies)}`;
    movieReviewTmpl.querySelector('.movie-review-overview-desc').innerHTML = `${movie.overview}`;

    elements.content.appendChild(movieReviewTmpl);
};

export const renderResultsMovie = (el) => {
    renderPoster(el);
    renderContent(el);
    renderGenres(el.genresList);
};