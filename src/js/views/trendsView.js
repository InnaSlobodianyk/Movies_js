import { elements, calcDate, limitMovieTitle, renderPagination } from './base';
import { imageUrl } from "../config";
import { renderGenresNames } from "./genreView";

export const imageFullUrl = (imageUrl, imagePath) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `<img src="${imageUrl}${imagePath}"  class="trendcard-img">`;
    }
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
                                
                                <ul class="genres">${renderGenresNames(movie.genre_ids)}</ul>
                            </figcaption>
                        </figure>
                    </div>
    `;
    elements.moviesList.insertAdjacentHTML('beforeend', markup);
};

export const renderResultsTrends = (movies, totalPages, page) =>  {
    movies.forEach(el => renderMovie(el));
    renderPagination(totalPages, page);
};