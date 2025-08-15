import type { RootState } from '@/app/providers/StoreProvider/config/store.ts'

export const getUserById = (state: RootState) => state.userReducer.user