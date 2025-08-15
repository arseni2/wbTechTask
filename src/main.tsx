import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { StoreProvider } from './app/providers/StoreProvider/ui/StoreProvider.tsx'
import { RouteProvider } from '@/app/providers/RouterProvider/ui/RouteProvider.tsx'


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <StoreProvider>
            <RouteProvider />
        </StoreProvider>
    </StrictMode>,
)
