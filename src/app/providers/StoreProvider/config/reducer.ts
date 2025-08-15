import {combineReducers} from "@reduxjs/toolkit";
import { userReducer } from '@/features/users/slices/UserSlice.ts'

export const rootReducer = combineReducers({
    userReducer,
})