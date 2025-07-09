import axios from 'axios';

const server = axios.create({
    baseURL: process.env.REACT_APP_BACKEND_URL + '/api',
});

class API {
    async login(email: string, password: string) {
        return server.post('/auth/login', {
            email,
            password,
        });
    }
}

export default new API();
