import axios from 'axios';
import { key, apiRequestGenresUrl } from '../config';

export default class Genre {

    async getAllGenres() {
        try {
            const { data } = await axios(`${apiRequestGenresUrl}?api_key=${key}`);
            this.genres = data.genres;
        } catch(error) {
            alert(error);
        }
    }
}