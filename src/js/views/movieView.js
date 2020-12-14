import {elements, calcDate, calcRatingWidth, limitMovieTitle} from "./base";
import { imageUrl } from "../config";
import { renderGenresNames } from "./genreView";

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
                    <figure class="movie-review__img-wrapper">
                        <img src="${imageFullUrl(imageUrl, movie.imagePath)}" class="movie-review__img">
                    </figure>
    `;
    elements.poster.insertAdjacentHTML('beforeend', markup);
};

export const renderGenres = genres => {
    const genresWrapper = document.querySelector('.movie-review__genres');

    genres.forEach( el => {
        const markup = `<li class="movie-review__genres-item">${el}</li>`;
        genresWrapper.insertAdjacentHTML('beforeend', markup);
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

const renderCountries = movie => {
    const countriesCell = elements.content.querySelector('.movie-review__country-desc');
    const countries = movie.countries;

    if(countries) {
        countriesCell.innerHTML = `<ul class="movie-review__country"></ul>`;

        const countryItemsWrapper = countriesCell.querySelector('.movie-review__country');

        countries.forEach( el => {
            const countryItemMarkup = `<li class="movie-review__country-item">${el.name}</li>`;

            countryItemsWrapper.insertAdjacentHTML('beforeend', countryItemMarkup);
        });
    }

};

const renderCompanies = movie => {
    const companiesCell = elements.content.querySelector('.movie-review__company-desc');
    const companies = movie.companies;

    if(companies) {
        companiesCell.innerHTML = `<ul class="movie-review__company"></ul>`;

        const companyItemsWrapper = companiesCell.querySelector('.movie-review__company');

        companies.forEach( el => {
            const companyItemMarkup = `<li class="movie-review__company-item">${el.name}</li>`;

            companyItemsWrapper.insertAdjacentHTML('beforeend', companyItemMarkup);
        });
    }

};

const renderTrailers = trailers => {
    if(trailers.length !== 0) {
        const contentWrapper = elements.content;
        const trailersSection = document.createElement('div');

        trailersSection.classList.add('movie-review__trailer', 'movie-review__section');
        contentWrapper.appendChild(trailersSection);
        trailersSection.innerHTML = `<h2 class="movie-review__title-second">Watch trailer</h2>`;

        if(trailers.length > 1) {
            trailersSection.innerHTML += `
                                    <div class="swiper-container">
                                        <div class="swiper-wrapper">
                                            <!-- Slides -->
                                        </div>
                                        
                                        <div class="swiper-button-prev"></div>
                                        <div class="swiper-button-next"></div>
                                    </div>
                                    `;
        }

        trailers.forEach(el => {
            const markupTrailer = `<div class="movie-review__trailer-item swiper-slide">
                                        <iframe width='560' height='315' src='https://www.youtube.com/embed/${el.key}' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture' allowfullscreen></iframe>
                                   </div>`;

            if(trailers.length > 1) {
                elements.content.querySelector('.swiper-wrapper').insertAdjacentHTML('beforeend', markupTrailer);

            } else {
                trailersSection.insertAdjacentHTML('beforeend', markupTrailer);
            }
        });
    }
};

const renderCast = (actor, placement) => {
    const castWrapper = placement.querySelector('.movie-review__actors-wrapper');
    const movieActorCardTmpl = elements.actorsCardTemplateID.content.cloneNode(true);

    movieActorCardTmpl.querySelector('.movie-review__actors-img').src = imageFullUrl(imageUrl, actor.profile_path);
    movieActorCardTmpl.querySelector('.movie-review__actors-name').innerHTML = actor.name;
    movieActorCardTmpl.querySelector('.movie-review__actors-character').innerHTML = actor.character;

    castWrapper.appendChild(movieActorCardTmpl);
};

const renderCastSection = actor => {
    if(actor.length !== 0) {
        const contentWrapper = elements.content;
        const castSection = document.createElement('div');

        castSection.classList.add('movie-review__actors', 'movie-review__section');
        contentWrapper.appendChild(castSection);
        castSection.innerHTML = `<h2 class="movie-review__title-second">Actors</h2>`;
        castSection.innerHTML += `<ul class="movie-review__actors-wrapper scrollbar"></ul>`;

        actor.forEach(el => renderCast(el, castSection));
    }
};

const renderSimilarMovies = (similarMovie, placement) => {
    const similarMoviesWrapper = placement.querySelector('.movie-review__similar-wrapper');
    const similarMovieTmpl = elements.similarMoviesTemplateID.content.cloneNode(true);

    similarMovieTmpl.querySelector('.movie-review__similar-img').src = imageFullUrl(imageUrl, similarMovie.poster_path);
    similarMovieTmpl.querySelector('.movie-review__similar-link').href = `/movie/#${similarMovie.id}`;
    similarMovieTmpl.querySelector('.movie-review__similar-title').innerHTML = limitMovieTitle(similarMovie.title);
    similarMovieTmpl.querySelector('.movie-review__similar-release').innerHTML = calcDate(similarMovie.release_date);
    similarMovieTmpl.querySelector('.movie-review__similar-rate').innerHTML = similarMovie.vote_average;
    similarMovieTmpl.querySelector('.movie-review__similar-genres').innerHTML = renderGenresNames(similarMovie.genre_ids);

    similarMoviesWrapper.appendChild(similarMovieTmpl);
};

const renderSimilarSection = similarMovie => {
    if(similarMovie.length !== 0) {
        const contentWrapper = elements.content;
        const similarSection = document.createElement('div');

        similarSection.classList.add('movie-review__similar', 'movie-review__section');
        contentWrapper.appendChild(similarSection);
        similarSection.innerHTML = `<h2 class="movie-review__title-second">More similar movies</h2>`;
        similarSection.innerHTML += `<ul class="movie-review__similar-wrapper scrollbar"></ul>`;

        similarMovie.forEach(el => renderSimilarMovies(el, similarSection));
    }
};

const renderRecommendMovies = (recommendMovie, placement) => {
    const recommendMoviesWrapper = placement.querySelector('.movie-review__recommend-wrapper');
    const recommendMovieTmpl = elements.recommendMoviesTemplateID.content.cloneNode(true);

    recommendMovieTmpl.querySelector('.movie-review__recommend-img').src = imageFullUrl(imageUrl, recommendMovie.poster_path);
    recommendMovieTmpl.querySelector('.movie-review__recommend-link').href = `/movie/#${recommendMovie.id}`;
    recommendMovieTmpl.querySelector('.movie-review__recommend-title').innerHTML = limitMovieTitle(recommendMovie.title);
    recommendMovieTmpl.querySelector('.movie-review__recommend-release').innerHTML = calcDate(recommendMovie.release_date);
    recommendMovieTmpl.querySelector('.movie-review__recommend-rate').innerHTML = recommendMovie.vote_average;
    recommendMovieTmpl.querySelector('.movie-review__recommend-genres').innerHTML = renderGenresNames(recommendMovie.genre_ids);

    recommendMoviesWrapper.appendChild(recommendMovieTmpl);
};

const renderRecommendSection = recommendMovie => {
    if(recommendMovie.length !== 0) {
        const contentWrapper = elements.content;
        const recommendSection = document.createElement('div');

        recommendSection.classList.add('movie-review__recommend', 'movie-review__section');
        contentWrapper.appendChild(recommendSection);
        recommendSection.innerHTML = `<h2 class="movie-review__title-second">Recommended movies</h2>`;
        recommendSection.innerHTML += `<ul class="movie-review__recommend-wrapper scrollbar"></ul>`;

        recommendMovie.forEach(el => renderRecommendMovies(el, recommendSection));
    }
};

const renderContent = movie => {
    const movieReviewTmpl = elements.movieReviewTemplateID.content.cloneNode(true);
    const ratingActive = movieReviewTmpl.querySelector('.rating__active');

    movieReviewTmpl.querySelector('.movie-review__title').innerHTML = `<span>${movie.title}</span>`;
    movieReviewTmpl.querySelector('.rating__base').innerHTML = `${renderStarIcons('base')}`;
    movieReviewTmpl.querySelector('.rating__value').innerHTML = `${movie.rate}`;
    movieReviewTmpl.querySelector('.movie-review__release').innerHTML = `${calcDate(movie.releaseDate)}`;
    movieReviewTmpl.querySelector('.movie-review__country-desc').innerHTML = `${renderRes(movie.countries)}`;
    movieReviewTmpl.querySelector('.movie-review__slogan-desc').innerHTML = `${movie.tagline}`;
    movieReviewTmpl.querySelector('.runtime').innerHTML = `<span>${movie.calcRuntime()}</span>`;
    ratingActive.style.width = `${calcRatingWidth(movie.rate)}`;
    ratingActive.innerHTML = `${renderStarIcons('active')}`;

    if(movie.budget !== 0) {
        movieReviewTmpl.querySelector('.movie-review__budget-desc').innerHTML = `$ ${changeFormat(movie.budget)}`;
    }

    movieReviewTmpl.querySelector('.movie-review__homepage-desc').innerHTML = `<a href="${movie.homepage}">${movie.homepage}</a>`;
    movieReviewTmpl.querySelector('.movie-review__overview-desc').innerHTML = `${movie.overview}`;

    elements.content.appendChild(movieReviewTmpl);
};

export const renderResultsMovie = (el) => {
    renderPoster(el);
    renderContent(el);
    renderCountries(el);
    renderCompanies(el);
    renderGenres(el.genresList);
    renderTrailers(el.videos);
    renderCastSection(el.cast);
    renderSimilarSection(el.similarMovies);
    renderRecommendSection(el.recommendMovies);
};