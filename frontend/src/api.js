import axios from 'axios';

const API = axios.create({
    baseURL: 'https://contact-book-backend-bvom.onrender.com/user'
});

export default API;
