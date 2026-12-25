import { AirplaneFill } from "react-bootstrap-icons";
import { Container, Nav, Navbar } from "react-bootstrap";

import { NavLink, useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

import "../../style/navbar.css";
import { useContext } from "react";

function NavbarComponent() {
  const navigate = useNavigate();

  const { user, logout, loading } = useContext(AuthContext);

  const handleLogOut = async () => {
    const success = await logout();

    if (success) {
      navigate("/auth");
    }
  };
  return (
    <Navbar expand="lg" className="navbar sticky-top">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="navbar-brand">
          <span className="brand-icon">
            <AirplaneFill />
          </span>
          <span>VEYOVA</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={NavLink} to="/" className="nav-link">
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/trips" className="nav-link">
              Explore Trips
            </Nav.Link>
            {!loading &&
              (user ? (
                <>
                  <Nav.Link
                    as={NavLink}
                    to="/myBookings"
                    className="nav-link"
                  >
                    My Bookings
                  </Nav.Link>
                  <Nav.Link
                    onClick={handleLogOut}
                    className="nav-link logout-link"
                  >
                    Logout
                  </Nav.Link>
                </>
              ) : (
                <Nav.Link as={NavLink} to="/auth" className="login-btn">
                  Login
                  <AirplaneFill className="ms-2 login-plane" />
                </Nav.Link>
              ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
