import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const Layout = () => {
  return (
    <>
     <Header/>
     <main className='pt-[90px] bg-gray-100 min-h-screen'>
        <Outlet/>
     </main>
     <Footer/> 
    </>
  )
}

export default Layout