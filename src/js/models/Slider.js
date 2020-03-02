import axios from 'axios';
import { key, apiRequestUrl } from '../config';

export default class Slider {
    constructor(page) {
        this.page = page;
    }

    async getPopulars() {
        try {
            const res = await axios(`${apiRequestUrl}popular?api_key=${key}&page=${this.page}`);
            this.result = res.data.results;
        } catch(error) {
            console.log(error);
        }
    }
}