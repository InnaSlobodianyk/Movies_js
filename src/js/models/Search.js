import axios from 'axios';
import { key, apiRequestSearchUrl } from '../config';

export default class Search {
    constructor(query, page) {
        this.query = query;
        this.page = page;
    }

    async getResults() {
        try {
            const res = await axios(`${apiRequestSearchUrl} ?api_key=${key}&query=${this.query}&page=${this.page}`); //themoviedb API
            this.result = res.data.results;
            this.totalPages = res.data.total_pages;
        } catch(error) {
            alert(error);
        }
    }
}