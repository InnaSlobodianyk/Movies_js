import axios from 'axios';
import { key } from '../config';

export default class Movie {
    constructor(id) {
        this.id = id;
    }

    async getMovie() {
        try {
            const res = await axios(`https://api.themoviedb.org/3/movie/${this.id}?api_key=${key}`);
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
        } catch(error) {
            console.log(error);
        }
    }
}