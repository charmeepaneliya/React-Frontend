import { onAuthStateChanged, signOut } from "firebase/auth";

import { AirplaneFill } from "react-bootstrap-icons";
import { Container, Nav, Navbar } from "react-bootstrap";

import { NavLink, useNavigate } from "react-router-dom";
import { firebaseAuth } from "../config/firebase";
import { useEffect, useState } from "react";
import "../../style/navbar.css";

function NavbarComponent() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);
  const handleLogOut = async () => {
    try {
      await signOut(firebaseAuth);

      console.log("logout successfully");

      navigate("/auth");
    } catch (error) {
      console.log("Logout Error:", error.message);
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

            {user ? (
              <Nav.Link onClick={handleLogOut} className="nav-link logout-link">
                Logout
              </Nav.Link>
            ) : (
              <Nav.Link as={NavLink} to="/auth" className="login-btn">
                Login
                <AirplaneFill className="ms-2 login-plane" />
              </Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
