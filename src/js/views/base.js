export const elements = {
    slider: document.querySelector('.swiper-wrapper'),
    searchForm: document.querySelector('.search'),
    searchInput: document.querySelector('.search-field'),
    sectionHeading: document.querySelector('.section-heading'),
    moviesList: document.querySelector('.movies-list'),
};

export const clearResults = () => {
    elements.moviesList.innerHTML = '';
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

export const imageFullUrl = (imageUrl, imagePath) => {
    if(imagePath === null) {
        return ` `;
    }else {
        return `<img src="${imageUrl}${imagePath}"  class="trendcard-img">`;
    }
};