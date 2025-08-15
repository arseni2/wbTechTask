import { router } from '@/app/providers/RouterProvider/config'
import { RouterProvider } from "react-router-dom"


export const RouteProvider = () => {
    return (
        <RouterProvider router={router} />
    )
}