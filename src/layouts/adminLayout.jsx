import React from 'react'
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../pages/adminSidebar';
import { AdminContextProvider } from "../contexts/AdminContext";


const AdminLayout = () => {
  return (
   <AdminContextProvider>
    <div className='flex w-full h-screen '>
        <AdminSidebar/>

        <div className='bg-white w-full'>
            <Outlet/>
        </div>
    </div>
   </AdminContextProvider>
  )
}

export default AdminLayout
