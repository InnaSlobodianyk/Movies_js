import axios from 'axios';
import { key, apiRequestTrendsUrl } from '../config';

export default class Trend {
    constructor(page) {
        this.page = page;
    }

    async getTrends() {
        try {
            const { data } = await axios(`${apiRequestTrendsUrl}?api_key=${key}&page=${this.page}`);
            this.result = data.results;
            this.totalPages = data.total_pages;
        } catch(error) {
            console.log(error);
        }
    }
}