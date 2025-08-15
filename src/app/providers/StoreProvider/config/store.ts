import {configureStore, type ThunkAction} from '@reduxjs/toolkit';
import {rootReducer} from "./reducer.ts";


export const store = configureStore({
    reducer: rootReducer,
})

export type AppDispatchType = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
    ReturnType,
    RootState,
    unknown,
    any
>;