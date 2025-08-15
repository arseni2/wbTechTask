import { createBrowserRouter } from 'react-router'
import { Users } from '@/pages/users/ui/Users.tsx'
import { UserDetail } from '@/pages/userDetail/ui/UserDetail.tsx'

export const router = createBrowserRouter([
    {
        path: '',
        Component: Users
    },
    {
        path: '/:id',
        Component: UserDetail
    },
])