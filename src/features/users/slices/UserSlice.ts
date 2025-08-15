import type { UserType } from '@/entities/user/type/userType'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
    createUserAPI,
    type CreateUserPayloadType,
    deleteUserAPI,
    editUserAPI, type EditUserPayloadType, getUserDetailAPI,
    getUsersAPI,
} from '@/features/users/api/api.ts'

export type InitialStateType = {
    user: UserType | null
    users: UserType[];
    total: number;
    page: number;
    limit: number;
    loading: boolean;
}


export const initialState: InitialStateType = {
    user: null,
    users: [],
    total: 0,
    page: 1,
    limit: 10,
    loading: false,
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            .addCase(getUsersThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(getUsersThunk.fulfilled, (state, action) => {
                state.loading = false
                state.users = action.payload.users
                state.total = action.payload.total
                state.page = action.payload.page
                state.limit = action.payload.limit
            })
            .addCase(getUsersThunk.rejected, (state) => {
                state.loading = false
            })

            .addCase(createUserThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(createUserThunk.fulfilled, (state, action) => {
                state.loading = false
                state.users.unshift(action.payload)
                state.total += 1
            })
            .addCase(createUserThunk.rejected, (state) => {
                state.loading = false
            })

            .addCase(editUserThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(editUserThunk.fulfilled, (state, action) => {
                state.loading = false
                const index = state.users.findIndex(u => u.id === action.payload.id)
                if (index !== -1) {
                    state.users[index] = action.payload
                }
            })
            .addCase(editUserThunk.rejected, (state) => {
                state.loading = false
            })

            .addCase(deleteUserThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(deleteUserThunk.fulfilled, (state, action) => {
                state.loading = false
                state.users = state.users.filter(u => u.id !== action.meta.arg)
                state.total -= 1
            })
            .addCase(deleteUserThunk.rejected, (state) => {
                state.loading = false
            })

            .addCase(getUserByIdThunk.pending, (state) => {
                state.loading = true
            })
            .addCase(getUserByIdThunk.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
            })
            .addCase(getUserByIdThunk.rejected, (state) => {
                state.loading = false
            })
    },
})

export const {  } = userSlice.actions

export const getUsersThunk = createAsyncThunk(
    'users/get',
    async ({ page = 1, limit = 10 }: { page: number; limit: number }) => {
        const users = await getUsersAPI({ page, limit: limit + 1 });
        const hasNextPage = users.length > limit;
        // проблема в том что mock api не возвращает total из-за этого не получается посчитать кол-во страниц
        return {
            users: users.slice(0, limit),
            total: (page - 1) * limit + users.slice(0, limit).length + (hasNextPage ? 1 : 0),
            page,
            limit,
        };
    }
);

export const createUserThunk = createAsyncThunk(
    'users/create',
    async (payload: CreateUserPayloadType) => {
        return await createUserAPI(payload)
    }
);

export const deleteUserThunk = createAsyncThunk(
    'users/delete',
    async (id: string) => {
        return await deleteUserAPI({ id })
    }
);

export const editUserThunk = createAsyncThunk(
    'users/edit',
    async (payload: EditUserPayloadType) => {
        return await editUserAPI(payload)
    }
);

export const getUserByIdThunk = createAsyncThunk(
    'users/getById',
    async (id: string) => {
        return await getUserDetailAPI({ id })
    }
);

export const userReducer = userSlice.reducer