import Movie from "../models/Movie";

export const elements = {
    slider: document.querySelector('.swiper-wrapper'),
    moviesList: document.querySelector('.movies-list'),
    pages: document.querySelector('.pagination'),
    searchForm: document.querySelector('.search'),
    searchInput: document.querySelector('.search-field'),
    sectionHeading: document.querySelector('.section-heading'),
    sectionMovie: document.querySelector('.section-movie'),
    poster: document.querySelector('.movie-review__poster'),
    content: document.querySelector('.movie-review__content'),
    actorsCardTemplateID: document.getElementById('actors-cards__template'),
    similarMoviesTemplateID: document.getElementById('similar-movies__template'),
    recommendMoviesTemplateID: document.getElementById('recommend-movies__template'),
    movieReviewTemplateID: document.getElementById('movie-review__template'),
};

export const calcDate = releaseDate => {
    if (releaseDate !== '') {
        const date = new Date(releaseDate);
        return date.getFullYear();
    }else {
        return '';
    }
};

export const limitMovieTitle = (title, limit = 28) => {
    const newTitle = [];

    if(title.length > limit) {
        title.split(' ').reduce((acc, cur) => {

            if(acc + cur.length <= limit) {
                newTitle.push(cur);
            }

            return acc + cur.length;
        }, 0);

        return `${newTitle.join(' ')}...`;
    }

    return title;
};

export const calcRatingWidth = rating => {
    const ratingValue = rating * 100 / 10;
    return `${ratingValue}%`;
};

export const getMovieData = async (id) => {
    const item = new Movie(id);
    await item.getMovie();

    return item;
};

export const clearResults = () => {
    elements.moviesList.innerHTML = '';
    elements.pages.innerHTML = '';
};

export const clearResultsMovie = () => {
    elements.content.innerHTML = '';
    elements.poster.innerHTML = '';

};

const firstPage = 1;
const createButton = (page, type) => `<a href="#" class="btn btn-primary pagination-${type}" data-goto=${type === 'prev' ? page - firstPage : page + firstPage}>Page ${type === 'prev' ? page - firstPage : page + firstPage}</a>`;
const clearButtons = () => elements.pages.innerHTML = '';

export const renderPagination = (totalPages, page) => {
    let button;

    if(page === firstPage && totalPages > firstPage) {
        button = createButton(page, 'next');
    } else if(page < totalPages) {
        button = `
                  ${createButton(page, 'prev')}
                  ${createButton(page, 'next')}
        `;
    } else if(page === totalPages && totalPages > firstPage) {
        button = createButton(page, 'prev');
    }

    if(typeof button !== "undefined" ) {
        clearButtons();
        elements.pages.insertAdjacentHTML('beforeend', button);
    }
};

export const renderImage = (imageUrl, imagePath) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `<img src="${imageUrl}${imagePath}" alt="movie image" class="trendcard-img">`;
    }
};