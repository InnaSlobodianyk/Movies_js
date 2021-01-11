import axios from 'axios';
import { key, apiRequestUrl } from '../config';

export default class Slider {
    constructor(page) {
        this.page = page;
    }

    async getPopulars() {
        try {
            const { data } = await axios(`${apiRequestUrl}popular?api_key=${key}&page=${this.page}`);
            this.result = data.results;
        } catch(error) {
            console.log(error);
        }
    }
}