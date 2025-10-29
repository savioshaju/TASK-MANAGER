import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet, useLocation } from 'react-router-dom'

const MainLayout = () => {
    const location = useLocation()
    const noHeaderRoutes = ['/user/:id']

    const pathname = location.pathname
    const shouldShowHeader = !pathname.startsWith('/user/')

    return (
        <>
            {shouldShowHeader && <Navbar />}
            <main className='pt-24 px-4'>
                <Outlet />
            </main>
        </>
    )
}

export default MainLayout