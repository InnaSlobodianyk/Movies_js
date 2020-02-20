import axios from 'axios';
import { key } from '../config';

export default class Trend {
    constructor(page) {
        this.page = page;
    }

    async getTrends() {
        try {
            const res = await axios(`https://api.themoviedb.org/3/trending/movie/day?api_key=${key}&page=${this.page}`);
            this.result = res.data.results;
            this.totalResults = res.data.total_results;
            this.totalPages = res.data.total_pages;
        } catch(error) {
            console.log(error);
        }
    }
}