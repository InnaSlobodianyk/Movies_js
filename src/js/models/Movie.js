import axios from 'axios';
import { key, apiRequestUrl } from '../config';

export default class Movie {
    constructor(id) {
        this.id = id;
    }

    async getMovie() {
        try {
            const res = await axios(`${apiRequestUrl}${this.id}?api_key=${key}&append_to_response=videos`);
            this.title = res.data.title;
            this.overview = res.data.overview;
            this.releaseDate = res.data.release_date;
            this.runtime = res.data.runtime;
            this.tagline = res.data.tagline;
            this.rate = res.data.vote_average;
            this.budget = res.data.budget;
            this.homepage = res.data.homepage;
            this.imagePath = res.data.poster_path;
            this.backdropPath = res.data.backdrop_path;
            this.genres = res.data.genres;
            this.countries = res.data.production_countries;
            this.companies = res.data.production_companies;
            this.videos = res.data.videos.results;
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