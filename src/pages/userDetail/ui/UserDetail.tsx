import { Box, Button, CircularProgress, Typography } from '@mui/material'
import { useEffect } from 'react'
import { getUserByIdThunk } from '@/features/users/slices/UserSlice.ts'
import { useNavigate, useParams } from 'react-router'
import type { AppDispatchType } from '@/app/providers/StoreProvider/config/store.ts'
import { useDispatch, useSelector } from 'react-redux'
import { getUserById } from '@/features/users/selectors/getUserById.ts'
import { getLoading } from '@/features/users/selectors/getUsers.ts'

export const UserDetail = () => {
    const dispatch = useDispatch<AppDispatchType>()
    const user = useSelector(getUserById)
    const loading = useSelector(getLoading)

    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(getUserByIdThunk(id!))
    }, [])

    const handleClick = () => {
        navigate(-1)
    }

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" my={4}>
                <CircularProgress />
            </Box>
        )
    }
    return (
        <div>
            <Button onClick={handleClick} variant={"outlined"}>назад</Button>
            {user ?
                <Box p={3}>
                    <Typography variant="h5" gutterBottom>
                        Детали пользователя
                    </Typography>

                    <Box display="flex" gap="10px" alignItems="center" mb={1}>
                        <Typography fontWeight="bold">Имя:</Typography>
                        <Typography>{user.firstName}</Typography>
                    </Box>

                    <Box display="flex" gap="10px" alignItems="center" mb={1}>
                        <Typography fontWeight="bold">Фамилия:</Typography>
                        <Typography>{user.lastName}</Typography>
                    </Box>

                    <Box display="flex" gap="10px" alignItems="center">
                        <Typography fontWeight="bold">Дата создания:</Typography>
                        <Typography>
                            {new Date(user.createdAt).toLocaleDateString('ru-RU')}
                        </Typography>
                    </Box>
                </Box>
                :
                <>
                    <Typography>нет пользователя</Typography>
                </>
            }
        </div>
    )
}