import axios from 'axios';
import { key, apiRequestUrl } from '../config';

export default class Movie {
    constructor(id) {
        this.id = id;
    }

    async getMovie() {
        try {
            const { data } = await axios(`${apiRequestUrl}${this.id}?api_key=${key}&append_to_response=videos`);
            this.title = data.title;
            this.overview = data.overview;
            this.releaseDate = data.release_date;
            this.runtime = data.runtime;
            this.tagline = data.tagline;
            this.rate = data.vote_average;
            this.budget = data.budget;
            this.homepage = data.homepage;
            this.imagePath = data.poster_path;
            this.backdropPath = data.backdrop_path;
            this.genres = data.genres;
            this.countries = data.production_countries;
            this.companies = data.production_companies;
            this.videos = data.videos.results;
        } catch(error) {
            console.log(error);
        }
    }

    calcRuntime() {
        const time = this.runtime;

        if(time !== null) {
            const hours = Math.floor(time / 60);
            let formatTime, mins, seconds = '00';

            if(hours) {
                mins = time % 60;

                if(mins < 10) {
                    mins = `0${mins}`;
                }
                formatTime = `${hours}:${mins}:${seconds}`;
            }else {
                mins = time;
                if(mins < 10) {
                    mins = `0${mins}`;
                }
                formatTime = `00:${mins}:${seconds}`;
            }

            return formatTime;
        }

    }

    getGenres() {
        const genresArr = this.genres;
        let genresNamesArr = [];
        genresArr.forEach(el => {
            genresNamesArr.push(el.name);
        });
        this.genresList = genresNamesArr;
    }

    async getCredits() {
        try {
            const res = await axios(`${apiRequestUrl}${this.id}/credits?api_key=${key}`);
            this.cast = res.data.cast;
            this.crew = res.data.crew;
        } catch(error) {
            console.log(error);
        }
    }

    async getSimilarMovies() {
        try {
            const res = await axios(`${apiRequestUrl}${this.id}/similar?api_key=${key}`);
            this.similarMovies = res.data.results;
        } catch(error) {
            console.log(error);
        }
    }

    async getRecommendMovies() {
        try {
            const res = await axios(`${apiRequestUrl}${this.id}/recommendations?api_key=${key}`);
            this.recommendMovies = res.data.results;
        } catch(error) {
            console.log(error);
        }
    }
}