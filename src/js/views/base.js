import { classNames } from '../globalClassNames';

export const elements = {
    slider:                     document.querySelector(classNames.sliderClass),
    moviesList:                 document.querySelector(classNames.moviesListClass),
    pages:                      document.querySelector(classNames.paginationClass),
    searchForm:                 document.querySelector(classNames.searchFormClass),
    searchInput:                document.querySelector(classNames.searchInputClass),
    sectionHeading:             document.querySelector(classNames.sectionHeadingClass),
    sectionMovie:               document.querySelector(classNames.sectionMovieClass),
    poster:                     document.querySelector(classNames.reviewPosterClass),
    content:                    document.querySelector(classNames.reviewContentClass),
    actorsCardTemplateID:       document.getElementById(classNames.actorsCardTemplateID),
    similarMoviesTemplateID:    document.getElementById(classNames.similarMoviesTemplateID),
    recommendMoviesTemplateID:  document.getElementById(classNames.recommendMoviesTemplateID),
    movieReviewTemplateID:      document.getElementById(classNames.movieReviewTemplateID),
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

export const checkIsFavorite = (isFavorite, id) => {
    const iconString = isFavorite ? 'fa-bookmark' : 'fa-bookmark-o';
    const movieCard = document.getElementById(`trendcard-${id}`);

    if(movieCard) {
        movieCard.querySelector('.favorites-icon .fa').setAttribute('class', `fa ${iconString}`);
    }
};