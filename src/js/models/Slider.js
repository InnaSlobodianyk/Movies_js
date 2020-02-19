import axios from 'axios';
import { key } from '../config';

export default class Slider {
    constructor(page) {
        this.page = page;
    }

    async getPopulars() {
        try {
            const res = await axios(`https://api.themoviedb.org/3/movie/popular?api_key=${key}&page=${this.page}`);
            this.result = res.data.results;
        } catch(error) {
            console.log(error);
        }
    }
}