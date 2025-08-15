import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Pagination,
    Box,
    CircularProgress,
    Popover,
    IconButton,
    Modal,
} from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatchType } from '@/app/providers/StoreProvider/config/store.ts'
import { createUserThunk, deleteUserThunk, editUserThunk, getUsersThunk } from '@/features/users/slices/UserSlice.ts'
import { type ChangeEvent, useEffect, useState, type MouseEvent } from 'react'
import {
    getUsers,
    getTotalUsers,
    getCurrentPage,
    getLimit,
    getLoading,
} from '@/features/users/selectors/getUsers.ts'
import { CreateUserForm, type FormValues } from '@/widgets/createUserForm/ui/CreateUserForm.tsx'
import type { UserType } from '@/entities/user/type/userType.ts'
import { useNavigate } from 'react-router'

export const Users = () => {
    const navigation = useNavigate()

    const dispatch = useDispatch<AppDispatchType>()
    const users = useSelector(getUsers)
    const total = useSelector(getTotalUsers)
    const currentPage = useSelector(getCurrentPage)
    const limit = useSelector(getLimit)
    const loading = useSelector(getLoading)

    const [page, setPage] = useState(currentPage)
    const [anchorEl, setAnchorEl] = useState<Record<string, HTMLElement | null>>({})
    const [editUser, setEditUser] = useState<typeof users[0] | null>(null)

    const totalPages = Math.ceil(total / limit)

    const handleClick = (userId: string, event: MouseEvent<HTMLButtonElement>) => {
        setAnchorEl((prev) => ({
            ...prev,
            [userId]: event.currentTarget,
        }))
    }
    const handleClose = (userId: string) => {
        setAnchorEl((prev) => ({
            ...prev,
            [userId]: null,
        }))
    }
    const handleChangePage = (_event: ChangeEvent<unknown>, value: number) => {
        setPage(value)
    }
    const handleClickEditUser = (user: UserType) => {
        handleClose(user.id)
        setEditUser(user)
    }
    const handleClickDeleteUser = (id: string) => {
        handleClose(id)
        dispatch(deleteUserThunk(id))
    }
    const handleSubmitCreateUser = (data: FormValues) => {
        dispatch(createUserThunk(data))
    }
    const handleSubmitEditUser = (data: FormValues, id: string) => {
        dispatch(editUserThunk({ ...data, id }))
        setEditUser(null)
    }

    useEffect(() => {
        dispatch(getUsersThunk({ page, limit }))
    }, [page, limit, dispatch])

    return (
        <>
            <Typography variant="h4" component="h2" align="center" gutterBottom>
                Пользователи
            </Typography>

            {loading ? (
                <Box display="flex" justifyContent="center" my={3}>
                    <CircularProgress />
                </Box>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell align="center" sx={{ fontWeight: 'bold' }}>ID</TableCell>
                                <TableCell align="center" sx={{ fontWeight: 'bold' }}>Имя</TableCell>
                                <TableCell align="center" sx={{ fontWeight: 'bold' }}>Фамилия</TableCell>
                                <TableCell align="center" sx={{ fontWeight: 'bold' }}>Дата создания</TableCell>
                                <TableCell align="center" sx={{ fontWeight: 'bold' }}>Действия</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.length > 0 ? (
                                users.map((user) => {
                                    const open = Boolean(anchorEl[user.id])

                                    return (
                                        <TableRow key={user.id} onClick={() => navigation(`/${user.id}`)}>
                                            <TableCell align="center">{user.id}</TableCell>
                                            <TableCell align="center">{user.firstName}</TableCell>
                                            <TableCell align="center">{user.lastName}</TableCell>
                                            <TableCell align="center">
                                                {format(new Date(user.createdAt), 'dd.MM.yyyy HH:mm', { locale: ru })}
                                            </TableCell>
                                            <TableCell align="center" onClick={(e) =>  e.stopPropagation()}>
                                                <IconButton
                                                    onClick={(e) => {
                                                        handleClick(user.id, e)
                                                    }}
                                                    size="small"
                                                >
                                                    <MoreVertIcon />
                                                </IconButton>
                                                <Popover
                                                    open={open}
                                                    anchorEl={anchorEl[user.id] || undefined}
                                                    onClose={() => handleClose(user.id)}
                                                    anchorOrigin={{
                                                        vertical: 'bottom',
                                                        horizontal: 'center',
                                                    }}
                                                    transformOrigin={{
                                                        vertical: 'top',
                                                        horizontal: 'center',
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{ p: 2 }}
                                                        onClick={() => handleClickEditUser(user)}
                                                    >
                                                        Редактировать "{user.firstName} {user.lastName}"
                                                    </Typography>
                                                    <Typography sx={{ p: 2, color: '#ec3a3a' }} onClick={() => handleClickDeleteUser(user.id)}>
                                                        Удалить "{user.firstName} {user.lastName}"
                                                    </Typography>
                                                </Popover>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        Пользователи не найдены
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {totalPages > 1 && (
                <Box display="flex" justifyContent="center" mt={3}>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={handleChangePage}
                        color="primary"
                        size="large"
                    />
                </Box>
            )}

            <Modal open={Boolean(editUser)} onClose={() => setEditUser(null)}>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 500,
                        bgcolor: 'background.paper',
                        borderRadius: 2,
                        boxShadow: 24,
                        p: 4,
                    }}
                >
                    <CreateUserForm onSubmit={(data) => handleSubmitEditUser(data, editUser?.id!)} isEditing={true} initialValues={{ lastName: editUser?.lastName || "", firstName: editUser?.firstName || "" }} title={"Редактирование пользователя"} />
                </Box>
            </Modal>

            <CreateUserForm onSubmit={(data) => handleSubmitCreateUser(data)} />
        </>
    )
}