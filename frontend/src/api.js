import axios from 'axios';

const API = axios.create({
    baseURL: 'https://contact-book-backend-bvom.onrender.com'
});

export default API;
