import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface InitialState {
    hasError: boolean,
    hasSuccessfulAction: boolean,
    message: string,
}
const initialState: InitialState = {
    hasError: false,
    hasSuccessfulAction: false,
    message: '',
}

const errorSlice = createSlice({
    name: 'error',
    initialState,
    reducers: {
        setError(state, action: PayloadAction<string>) {
            state.hasError = true;
            state.message = action.payload;
        },
        setSuccessfulAction(state, action: PayloadAction<string>) {
            state.hasError = false;
            state.hasSuccessfulAction = true;
            state.message = action.payload;
        },
        clearError(state) {
            state.hasError = false;
            state.hasSuccessfulAction = false,
            state.message = '';
        },
    }
});

export const {setError, setSuccessfulAction, clearError} = errorSlice.actions;
export default errorSlice.reducer;
