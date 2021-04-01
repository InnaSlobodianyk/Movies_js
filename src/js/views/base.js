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
    favoriteSection:            document.querySelector(classNames.sectionFavoriteClass),
    commonFavoriteSection:      document.querySelector(classNames.commonFavoriteClass),
    actorsCardTemplateID:       document.getElementById(classNames.actorsCardTemplateID),
    similarMoviesTemplateID:    document.getElementById(classNames.similarMoviesTemplateID),
    recommendMoviesTemplateID:  document.getElementById(classNames.recommendMoviesTemplateID),
    movieReviewTemplateID:      document.getElementById(classNames.movieReviewTemplateID),
    movieCardTemplateID:        document.getElementById(classNames.movieCardTemplateID),
};

export const calcDate = releaseDate => {
    if (releaseDate !== '') {
        const date = new Date(releaseDate);
        return date.getFullYear();
    }else {
        return '';
    }
};

export const limitMovieTitle = ( title, limit = 28 ) => {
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
const clearButtons = () => {
    if(elements.pages) {
        elements.pages.innerHTML = '';
    }
};

export const renderPagination = ( totalPages, page ) => {
    let button;

    if(page === firstPage && totalPages > firstPage) {
        button = createButton(page, classNames.next);
    } else if(page < totalPages) {
        button = `
                  ${createButton(page, classNames.prev)}
                  ${createButton(page, classNames.next)}
        `;
    } else if(page === totalPages && totalPages > firstPage) {
        button = createButton(page, classNames.prev);
    }

    if(typeof button !== "undefined" ) {
        clearButtons();

        if(elements.pages) {
            elements.pages.insertAdjacentHTML('beforeend', button);
        }
    }
};

export const renderImage = ( imageUrl, imagePath ) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `<img src="${imageUrl}${imagePath}" alt="movie image" class="trendcard__img">`;
    }
};

export const checkIsFavorite = ( isFavorite, id ) => {
    const iconString = isFavorite ? classNames.bookmark : classNames.bookmarkO;
    const movieCard = document.getElementById(`trendcard-${id}`);
    const movieReview = document.querySelector('.movie-review .favorites-icon .fa');

    if(movieCard) {
        movieCard.querySelector(classNames.favoriteIconClass).setAttribute(classNames.classAttribute, `fa ${iconString}`);
    } else if(movieReview) {
        movieReview.setAttribute(classNames.classAttribute, `fa ${iconString}`);
    }
};

export const checkMovies = ( movies, id, state ) => {
    const idx = parseInt(movies.findIndex(el => el.id === id));

    movies.forEach(el => {
        if(el.id) {
            checkIsFavorite(state.isFavorite(el.id), el.id);
        }
    });

    if(idx !== -1) {
        state.addFavorite(
            id,
            movies[idx].title,
            movies[idx].overview,
            movies[idx].release_date,
            movies[idx].vote_average,
            movies[idx].poster_path,
            movies[idx].genre_ids
        );
    }

    checkIsFavorite(true, id);
};