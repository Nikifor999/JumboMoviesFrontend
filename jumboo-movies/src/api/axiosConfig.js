import axios from 'axios';

export default axios.create({
    baseURL: 'http://localhost:8080/jumboo_movies',
    headers: {
        'Content-Type': 'application/json',
    },
});
