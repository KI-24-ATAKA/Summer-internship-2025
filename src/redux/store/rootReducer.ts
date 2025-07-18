import {combineReducers} from '@reduxjs/toolkit';
import authReducer from '../slices/Auth/authSlice';

export const rootReducer = combineReducers({
    auth: authReducer,
});
