import type { RootState } from '@/app/providers/StoreProvider/config/store.ts'

export const getUsers = (state: RootState) => state.userReducer.users;
export const getTotalUsers = (state: RootState) => state.userReducer.total;
export const getCurrentPage = (state: RootState) => state.userReducer.page;
export const getLimit = (state: RootState) => state.userReducer.limit;
export const getLoading = (state: RootState) => state.userReducer.loading;