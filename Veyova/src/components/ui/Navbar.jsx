import { onAuthStateChanged, signOut } from 'firebase/auth';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink, useNavigate } from 'react-router-dom';
import { firebaseAuth } from '../config/firebase';
import { useEffect, useState } from 'react';

function NavbarComponent() {

  const navigate = useNavigate();
  const [user,setUser] = useState(null);

  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(firebaseAuth,(currentUser)=>{
      setUser(currentUser);
    });

    return () => unsubscribe();
  },[]);
  const handleLogOut = async  () =>{
    try {
      await signOut(firebaseAuth);

      console.log("logout successfully");

      navigate("/auth");
    } catch (error) {
      console.log("Logout Error:",error.message);
    }
  }
  return (
    <Navbar expand="lg" className="navbar sticky-top">
      <Container className=''>
        <Navbar.Brand className='navbar-brand' as={NavLink} to="/">Veyova</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link className='nav-link' as={NavLink} to="/">Home</Nav.Link>
            <Nav.Link className='nav-link' as={NavLink} to="/trips">Trips</Nav.Link>

            {user?(
              <>
                  <Nav.Link className='nav-link' onClick={handleLogOut}>LogOut</Nav.Link>
              </>
            ):(
              <>
                  <Nav.Link className='nav-link' as={NavLink} to="/auth">Login</Nav.Link>
              </>
            )}

            
            
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;