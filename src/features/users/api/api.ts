import { instance } from '@/app/api/config/api.ts'
import type { UserType } from '@/entities/user/type/userType.ts'

type GetUsersPayloadType = {
    page?: number,
    limit?: number,
}
export const getUsersAPI = async ({ limit, page }: GetUsersPayloadType) => {
    const data = await instance.get<UserType[]>(`users?page=${page}&limit=${limit}`)
    return data.data
};

export type CreateUserPayloadType = Pick<UserType, "lastName" | "firstName">
export const createUserAPI = async (payload: CreateUserPayloadType) => {
    const data = await instance.post<UserType>(`users`, {
        ...payload,
    })
    return data.data
};

export type DeleteUserPayloadType = { id: string }
export const deleteUserAPI = async (payload: DeleteUserPayloadType) => {
    const data = await instance.delete<UserType>(`users/${payload.id}`)
    return data.data
};

export type EditUserPayloadType = Pick<UserType, "lastName" | "firstName" | "id">
export const editUserAPI = async (payload: EditUserPayloadType) => {
    const data = await instance.put<UserType>(`users/${payload.id}`, { ...payload })
    return data.data
};

export type GetUserDetailPayloadType = { id: string }
export const getUserDetailAPI = async (payload: GetUserDetailPayloadType) => {
    const data = await instance.get<UserType>(`users/${payload.id}`)
    return data.data
};