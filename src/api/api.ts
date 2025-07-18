import axios from 'axios';
import {ILoginResponse} from 'types/ServerResponses';

const server = axios.create({
    baseURL: process.env.REACT_APP_BACKEND_URL,
});

class API {
    async login(email: string, password: string) {
        return server.post<ILoginResponse>('/api/auth/login', {
            email,
            password,
        });
    }

    saveToken(accessToken: string) {
        localStorage.setItem('accessToken', accessToken);
    }
}

export default new API();
