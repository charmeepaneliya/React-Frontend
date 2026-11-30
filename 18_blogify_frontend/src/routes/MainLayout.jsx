import Navbar from "../ui/Navbar"
import { Outlet } from "react-router-dom"

const MainLayout = () => {
  return (
    <div className="blogify-app">
      <Navbar/>
      <main className="blogify-main">
        <Outlet/>
      </main>
      <footer className="blogify-footer">
        <div className="container">
          <span className="blogify-footer-brand">Blogify</span>
          <span>Ideas, stories, and perspectives worth sharing.</span>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
