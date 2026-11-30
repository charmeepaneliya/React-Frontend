import UserTable from "../components/User"
import Profile from "../pages/Profile";
import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem("user"));


  return (
    <div className="blogify-dashboard">
      <section className="blogify-hero">
        <Container>
          <div className="blogify-hero-copy">
            <span className="blogify-eyebrow">A little space for big ideas</span>
            <h1>{user?.name ? `Welcome back, ${user.name}.` : "Stories worth sharing."}</h1>
            <p>Discover fresh perspectives, explore thoughtful reads, and make room for your next great idea.</p>
            <Button as={Link} to="/blogs" className="blogify-primary-button">
              Explore the stories
            </Button>
          </div>
          <div className="blogify-hero-art" aria-hidden="true">
            <span className="blogify-hero-orbit blogify-hero-orbit-one" />
            <span className="blogify-hero-orbit blogify-hero-orbit-two" />
            <span className="blogify-hero-note">Ideas<br />live here.</span>
          </div>
        </Container>
      </section>
      {user?.role === "admin" ? (
        <UserTable/>
      ):(
        <Profile/>
      )}
    </div>
  )
}

export default Dashboard
