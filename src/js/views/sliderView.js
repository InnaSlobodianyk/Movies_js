import { elements, calcDate, limitMovieTitle, calcRatingWidth } from "./base";
import { imageUrl } from "../config";
import Movie from "../models/Movie";

const imageFullUrl = ( imageUrl, imagePath ) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `background-image: url(${imageUrl}${imagePath})`;
    }
};

const renderMovie = movie => {
    const markup = `
                    <li id="${movie.id}" class="swiper-slide" style="${imageFullUrl(imageUrl, movie.backdrop_path)}">
                        <div class="container">
                            <div class="section-intro-wrapper">
                                <h2 class="section-intro-title">${movie.title}</h2>
                                <div class="section-intro-info">
                                    <span class="section-intro-release">${calcDate(movie.release_date)}</span>
                                    <ul class="genres"></ul>
                                </div>
                                <p>${limitMovieTitle(movie.overview, 360)}</p>
                                <div class="rating-wrapper">
                                    <div class="rating-base">
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                        <i class="fa fa-star-o"></i>
                                    </div>
                                    <div class="rating-active" ${calcRatingWidth(movie.vote_average)}">
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                        <i class="fa fa-star"></i>
                                    </div>
                                </div>
                                <span>${movie.vote_average}</span>
                                <div class="section-intro-runtime">
                                    <span></span>
                                </div>
                                <a href="#${movie.id}" class="btn btn-primary movie-permalink">Watch now</a>
                            </div>
                        </div>
                    </li>
    `;
    elements.slider.insertAdjacentHTML('beforeend', markup);
};

export const getDetailsMovie = movies => {
    movies.forEach(async(el) => {
        const item = new Movie(el.id);

        try {
            await item.getMovie();
            const runtime = item.calcRuntime();

            const parentEl = document.getElementById(el.id);
            const iconClock = `<i class="fa fa-clock-o"></i>`;

            if(parentEl) {
                item.genres.forEach(el => {
                    const markup = `<li>${el.name}</li>`;
                    parentEl.querySelector('.genres').insertAdjacentHTML('beforeend', markup);
                });

                if(typeof runtime !== "undefined") {
                    parentEl.querySelector('.section-intro-runtime').insertAdjacentHTML('afterbegin', iconClock);
                    parentEl.querySelector('.section-intro-runtime span').textContent = runtime;
                }
            }
        } catch(error) {
            console.log(error);
        }

    });

};

export const renderResults = movies =>  {
    movies.forEach(el => renderMovie(el));
};