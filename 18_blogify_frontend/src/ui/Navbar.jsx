import { Link, useNavigate } from "react-router-dom";
import { Container, Nav, Navbar as BootstrapNavbar } from "react-bootstrap";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };
  return (
    <BootstrapNavbar expand="lg" className="blogify-navbar">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="blogify-brand">
          <span className="blogify-brand-mark">B</span>
          Blogify
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="blogify-navbar-links" />
        <BootstrapNavbar.Collapse id="blogify-navbar-links">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/blogs">Explore blogs</Nav.Link>
            {!token && !user &&(
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register" className="blogify-nav-cta">
                  Get started
                </Nav.Link>
              </>
            )}
            {(token || user) && (
              <>
                <Nav.Link as={Link} to="/add-blog">Add blog</Nav.Link>
                <Nav.Link as={Link} to="/profile">Profile & Blogs</Nav.Link>
                <button onClick={handleLogout} className="blogify-logout">
                  Logout
                </button>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
