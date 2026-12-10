import React from 'react'
import NavbarComponent from '../components/ui/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div>
      <NavbarComponent/>
      <Outlet/>
    </div>
  )
}

export default MainLayout
