import { imageUrl } from '../config';
import { elements, calcDate, limitMovieTitle, imageFullUrl } from './base';
import Movie from "../models/Movie";

export const getInput = () => elements.searchInput.value;

export const clearInput = () => {
    elements.searchInput.value = '';
};

const renderMovie = movie => {
    const markup = `
                    <div class="col-12 col-md-4 col-lg-3">
                    
                        <figure id="trendcard-${movie.id}" class="trendcard">
                            <div class="trendcard-thumb">
                                ${imageFullUrl(imageUrl, movie.poster_path)}
                                <div class="trendcard-rating">
                                    <span>${movie.vote_average}</span>
                                </div>
                                
                                <div class="trendcard-description">
                                    <div class="trendcard-heading">
                                        <div class="trendcard-info">
                                            <a href="movie.html?#${movie.id}" class="trendcard-permalink">
                                                <h3 class="trendcard-title">${movie.title}</h3>
                                            </a>
                                        </div>
                                    </div>
                                    
                                    <div class="trendcard-description-content">
                                        <p>${limitMovieTitle(movie.overview, 180)}</p>
                                    </div>
                                    
                                    <div class="runtime">
                                        <span></span>
                                    </div>
                                    
                                    <a href="movie.html?#${movie.id}" class="btn btn-primary">Details</a>
                                </div>
                                
                            </div>
                            
                            <figcaption class="trendcard-heading">
                                <div class="trendcard-info-wrapper">
                                    <div class="trendcard-info">
                                        <a href="movie.html?#${movie.id}" class="trendcard-permalink">
                                            <h3 class="trendcard-title">${limitMovieTitle(movie.title)}</h3>
                                        </a>
                                        
                                        <span class="trendcard-release">${calcDate(movie.release_date)}</span>
                                    </div>
                                    
                                    <div class="trendcard-info-details">
                                        <a href="#" class="trendcard-icon favorites-icon" data-hash="${movie.id}">
                                            <i class="fa fa-bookmark-o"></i>
                                        </a>
                                    </div>
                                    
                                </div>
                                
                                <ul class="genres"></ul>
                            </figcaption>
                        </figure>
                    </div>
    `;
    elements.moviesList.insertAdjacentHTML('beforeend', markup);
};

export const getDetailsMovie = movies => {
    movies.forEach(async(el) => {
        const item = new Movie(el.id);

        try {
            await item.getMovie();
            const runtime = item.calcRuntime();

            const parentEl = document.getElementById(`trendcard-${el.id}`);
            const iconClock = `<i class="fa fa-clock-o"></i>`;

            if(parentEl) {
                item.genres.forEach(el => {
                    const markup = `<li>${el.name}</li>`;
                    parentEl.querySelector('.trendcard .genres').insertAdjacentHTML('beforeend', markup);
                });

                if(typeof runtime !== "undefined") {
                    parentEl.querySelector('.runtime').insertAdjacentHTML('afterbegin', iconClock);
                    parentEl.querySelector('.runtime span').textContent = runtime;
                }
            }
        } catch(error) {
            console.log(error);
        }

    });

};

export const renderResults = movies => {
    movies.forEach(el => renderMovie(el));
};