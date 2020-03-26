export const elements = {
    slider: document.querySelector('.swiper-wrapper'),
    sectionMovie: document.querySelector('.section-movie'),
    poster: document.querySelector('.movie-review-poster'),
    content: document.querySelector('.movie-review-content'),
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