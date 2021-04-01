import { classNames } from "../globalClassNames";
import { elements, calcDate, calcRatingWidth, limitMovieTitle } from "./base";
import { imageUrl } from "../config";
import { renderGenresNames } from "./genreView";

const imageFullUrl = ( imageUrl, imagePath ) => {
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
    const genresWrapper = document.querySelector(classNames.reviewGenresClass);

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
        if(type === classNames.base) {
            markup += `<i class="fa fa-star-o"></i>`;
        }else {
            markup += `<i class="fa fa-star"></i>`;
        }
    }

    return markup;
};

const renderCountries = movie => {
    const countriesCell = elements.content.querySelector(classNames.reviewCountriesCellClass);
    const countries = movie.countries;

    if(countries) {
        countriesCell.innerHTML = `<ul class="movie-review__country"></ul>`;

        const countryItemsWrapper = countriesCell.querySelector(classNames.reviewCountryWrapperClass);

        countries.forEach( el => {
            const countryItemMarkup = `<li class="movie-review__country-item">${el.name}</li>`;

            countryItemsWrapper.insertAdjacentHTML('beforeend', countryItemMarkup);
        });
    }

};

const renderCompanies = movie => {
    const companiesCell = elements.content.querySelector(classNames.reviewCompaniesCellClass);
    const companies = movie.companies;

    if(companies) {
        companiesCell.innerHTML = `<ul class="movie-review__company"></ul>`;

        const companyItemsWrapper = companiesCell.querySelector(classNames.reviewCompanyWrapperClass);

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

        trailersSection.classList.add(classNames.movieTrailerSection, classNames.movieSection);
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
                elements.content.querySelector(classNames.sliderClass).insertAdjacentHTML('beforeend', markupTrailer);

            } else {
                trailersSection.insertAdjacentHTML('beforeend', markupTrailer);
            }
        });
    }
};

const renderCast = ( actor, placement ) => {
    const castWrapper = placement.querySelector(classNames.reviewCastWrapperClass);
    const movieActorCardTmpl = elements.actorsCardTemplateID.content.cloneNode(true);

    movieActorCardTmpl.querySelector(classNames.reviewCastImgClass).src = imageFullUrl(imageUrl, actor.profile_path);
    movieActorCardTmpl.querySelector(classNames.reviewCastNameClass).innerHTML = actor.name;
    movieActorCardTmpl.querySelector(classNames.reviewCastCharacterClass).innerHTML = actor.character;

    castWrapper.appendChild(movieActorCardTmpl);
};

const renderCastSection = actor => {
    if(actor.length !== 0) {
        const contentWrapper = elements.content;
        const castSection = document.createElement('div');

        castSection.classList.add(classNames.movieActorsSection, classNames.movieSection);
        contentWrapper.appendChild(castSection);
        castSection.innerHTML = `<h2 class="movie-review__title-second">Actors</h2>`;
        castSection.innerHTML += `<ul class="movie-review__actors-wrapper scrollbar"></ul>`;

        actor.forEach(el => renderCast(el, castSection));
    }
};

const renderSimilarMovies = ( similarMovie, placement ) => {
    const similarMoviesWrapper = placement.querySelector(classNames.reviewSimilarWrapperClass);
    const similarMovieTmpl = elements.similarMoviesTemplateID.content.cloneNode(true);

    similarMovieTmpl.querySelector(classNames.reviewSimilarImgClass).src = imageFullUrl(imageUrl, similarMovie.poster_path);
    similarMovieTmpl.querySelector(classNames.reviewSimilarLinkClass).href = `/movie/#${similarMovie.id}`;
    similarMovieTmpl.querySelector(classNames.reviewSimilarTitleClass).innerHTML = limitMovieTitle(similarMovie.title);
    similarMovieTmpl.querySelector(classNames.reviewSimilarDateClass).innerHTML = calcDate(similarMovie.release_date);
    similarMovieTmpl.querySelector(classNames.reviewSimilarRateClass).innerHTML = similarMovie.vote_average;
    similarMovieTmpl.querySelector(classNames.reviewSimilarGenresClass).innerHTML = renderGenresNames(similarMovie.genre_ids);

    similarMoviesWrapper.appendChild(similarMovieTmpl);
};

const renderSimilarSection = similarMovie => {
    if(similarMovie.length !== 0) {
        const contentWrapper = elements.content;
        const similarSection = document.createElement('div');

        similarSection.classList.add(classNames.movieSimilarSection, classNames.movieSection);
        contentWrapper.appendChild(similarSection);
        similarSection.innerHTML = `<h2 class="movie-review__title-second">More similar movies</h2>`;
        similarSection.innerHTML += `<ul class="movie-review__similar-wrapper scrollbar"></ul>`;

        similarMovie.forEach(el => renderSimilarMovies(el, similarSection));
    }
};

const renderRecommendMovies = ( recommendMovie, placement ) => {
    const recommendMoviesWrapper = placement.querySelector(classNames.reviewRecommendClass);
    const recommendMovieTmpl = elements.recommendMoviesTemplateID.content.cloneNode(true);

    recommendMovieTmpl.querySelector(classNames.reviewRecommendImgClass).src = imageFullUrl(imageUrl, recommendMovie.poster_path);
    recommendMovieTmpl.querySelector(classNames.reviewRecommendLinkClass).href = `/movie/#${recommendMovie.id}`;
    recommendMovieTmpl.querySelector(classNames.reviewRecommendTitleClass).innerHTML = limitMovieTitle(recommendMovie.title);
    recommendMovieTmpl.querySelector(classNames.reviewRecommendDateClass).innerHTML = calcDate(recommendMovie.release_date);
    recommendMovieTmpl.querySelector(classNames.reviewRecommendRateClass).innerHTML = recommendMovie.vote_average;
    recommendMovieTmpl.querySelector(classNames.reviewRecommendGenresClass).innerHTML = renderGenresNames(recommendMovie.genre_ids);

    recommendMoviesWrapper.appendChild(recommendMovieTmpl);
};

const renderRecommendSection = recommendMovie => {
    if(recommendMovie.length !== 0) {
        const contentWrapper = elements.content;
        const recommendSection = document.createElement('div');

        recommendSection.classList.add(classNames.movieRecommendSection, classNames.movieSection);
        contentWrapper.appendChild(recommendSection);
        recommendSection.innerHTML = `<h2 class="movie-review__title-second">Recommended movies</h2>`;
        recommendSection.innerHTML += `<ul class="movie-review__recommend-wrapper scrollbar"></ul>`;

        recommendMovie.forEach(el => renderRecommendMovies(el, recommendSection));
    }
};

const renderContent = ( movie, isFavorite ) => {
    const movieReviewTmpl = elements.movieReviewTemplateID.content.cloneNode(true);
    const ratingActive = movieReviewTmpl.querySelector(classNames.ratingActiveClass);

    movieReviewTmpl.querySelector(classNames.reviewTitleClass).innerHTML = `<span>${movie.title}</span>`;
    movieReviewTmpl.querySelector(classNames.ratingBaseClass).innerHTML = `${renderStarIcons(classNames.base)}`;
    movieReviewTmpl.querySelector(classNames.ratingValueClass).innerHTML = `${movie.rate}`;
    movieReviewTmpl.querySelector(classNames.reviewDateClass).innerHTML = `${calcDate(movie.releaseDate)}`;
    movieReviewTmpl.querySelector(classNames.reviewCountriesCellClass).innerHTML = `${renderRes(movie.countries)}`;
    movieReviewTmpl.querySelector(classNames.reviewSloganClass).innerHTML = `${movie.tagline}`;
    movieReviewTmpl.querySelector(classNames.runtimeClass).innerHTML = `<span>${movie.calcRuntime()}</span>`;
    movieReviewTmpl.querySelector(classNames.reviewFavoriteIcon).dataset.hash = `${movie.id}`;
    ratingActive.style.width = `${calcRatingWidth(movie.rate)}`;
    ratingActive.innerHTML = `${renderStarIcons(classNames.active)}`;

    if(movie.budget !== 0) {
        movieReviewTmpl.querySelector(classNames.reviewBudgetClass).innerHTML = `$ ${changeFormat(movie.budget)}`;
    }

    movieReviewTmpl.querySelector(classNames.reviewUrlClass).innerHTML = `<a href="${movie.homepage}">${movie.homepage}</a>`;
    movieReviewTmpl.querySelector(classNames.reviewOverviewClass).innerHTML = `${movie.overview}`;

    if(isFavorite) {
        movieReviewTmpl.querySelector(classNames.movieFavoriteIconClass).classList.add(classNames.bookmark);
    } else {
        movieReviewTmpl.querySelector(classNames.movieFavoriteIconClass).classList.add(classNames.bookmarkO);
    }

    elements.content.appendChild(movieReviewTmpl);
};

export const renderResultsMovie = ( el ) => {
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