import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Profile from '../user/UserProfile'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import UserLayout from '../user/UserLayout'
import UserManageAddress from '../user/UserManageAddress'
import UserPanCard from '../user/UserPanCard'
import UserOrders from '../user/UserOrders'
import UserChangePassword from '../user/UserChangePassword'

const ProfileRoutes = () => {
    return (

        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className='grow'>
                <Routes>
                    <Route path="/" element={<UserLayout />}>
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/addresses" element={<UserManageAddress/>}/>
                        <Route path="/pan-card" element={<UserPanCard/>}/>
                        <Route path="/orders" element={<UserOrders/>}/>
                        <Route path="/change-password" element={<UserChangePassword/>}/>
                    </Route>

                </Routes>
            </main>
            <Footer />
        </div>

    )
}

export default ProfileRoutes
