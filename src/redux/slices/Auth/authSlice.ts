import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ILoginResponse} from 'types/ServerResponses';

interface IAuthState {
    isAuth: boolean,
    accessToken: string,
    refreshToken: string,
}

const initialState: IAuthState = {
    isAuth: false,
    accessToken: '',
    refreshToken: '',
};

const authSlice = createSlice({
    name: 'Auth',
    initialState,
    reducers: {
        login(state, action: PayloadAction<ILoginResponse>) {
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
            state.isAuth = true;
        },
    },
});

export const {login} = authSlice.actions;
export default authSlice.reducer;
