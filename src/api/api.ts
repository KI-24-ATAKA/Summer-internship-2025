import axios from 'axios';

const server = axios.create({
    baseURL: process.env.REACT_APP_BACKEND_URL,
});

class API {
    async login(email: string, password: string) {
        return server.post('/api/auth/login', {
            email,
            password,
        });
    }

    saveToken(accessToken: string) {
        localStorage.setItem('accessToken', accessToken);
    }
}

export default new API();
