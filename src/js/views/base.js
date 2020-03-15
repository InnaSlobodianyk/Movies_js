export const elements = {
    slider: document.querySelector('.swiper-wrapper'),
    searchForm: document.querySelector('.search'),
    searchInput: document.querySelector('.search-field'),
    sectionHeading: document.querySelector('.section-heading'),
    moviesList: document.querySelector('.movies-list'),
    pages: document.querySelector('.pagination'),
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
    return `style="width: ${ratingValue}%;"`;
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

const createButton = (page, type) => `<a href="#" class="btn btn-primary pagination-${type}" data-goto=${type === 'prev' ? page - 1 : page + 1}>Page ${type === 'prev' ? page - 1 : page + 1}</a>`;

export const renderPagination = (totalPages, page) => {
    let button;
    if(page === 1 && totalPages > 1) {
        button = createButton(page, 'next');
    }else if(page < totalPages) {
        button = `
                  ${createButton(page, 'prev')}
                  ${createButton(page, 'next')}
        `;
    }else if(page === totalPages && totalPages > 1) {
        button = createButton(page, 'prev');
    }

    if(typeof button !== "undefined" ) {
        elements.pages.insertAdjacentHTML('beforeend', button);
    }
};

export const imageFullUrl = (imageUrl, imagePath) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `<img src="${imageUrl}${imagePath}"  class="trendcard-img">`;
    }
};