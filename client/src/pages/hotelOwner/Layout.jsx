import React, { useEffect } from 'react'
import Navbar from '../../components/hotelOwner/Navbar'
import Sidebar from '../../components/hotelOwner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

function Layout() {
  const {isOwner,navigate}=useAppContext()

  // Removed automatic redirect to allow non-owners to view registration prompt in dashboard
  /*
  useEffect(()=>{
    if(!isOwner){
      navigate('/')
    }
  },[isOwner])
  */
  return (
    <div className='flex flex-col h-screen'>
      <Navbar/>
      <div className='flex flex-1 overflow-hidden'>
        <Sidebar/>
        <main className='flex-1 overflow-y-auto p-4'>
          <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default Layout
