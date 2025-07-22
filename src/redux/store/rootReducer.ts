import {combineReducers} from '@reduxjs/toolkit';
import authReducer from '../slices/Auth/authSlice';
import errorReducer from '../slices/Error/errorSlice'

export const rootReducer = combineReducers({
    auth: authReducer,
    error: errorReducer,
});
