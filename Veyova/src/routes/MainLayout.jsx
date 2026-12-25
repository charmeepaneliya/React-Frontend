import NavbarComponent from '../components/ui/Navbar'
import Footer from '../components/ui/Footer'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div>
      <NavbarComponent/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default MainLayout
