import axios from 'axios';
import {ILoginRequest, IRegisterRequest} from 'types/ServerRequests';
import {ILoginResponse} from 'types/ServerResponses';

const server = axios.create({
    baseURL: process.env.REACT_APP_BACKEND_URL,
});

class API {
    async login(body: ILoginRequest) {
        return server.post<ILoginResponse>('/api/auth/login', body);
    }

    async register(body: IRegisterRequest) {
        return server.post('/api/auth/register', body);
    }

    saveToken(accessToken: string) {
        localStorage.setItem('accessToken', accessToken);
    }
}

export default new API();
