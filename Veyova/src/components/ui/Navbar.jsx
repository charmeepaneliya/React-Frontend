import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from 'react-router-dom';

function NavbarComponent() {
  return (
    <Navbar expand="lg" className="navbar">
      <Container>
        <Navbar.Brand className='navbar-brand' as={NavLink} to="/">Veyova</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link className='nav-link' as={NavLink} to="/">Home</Nav.Link>
            <Nav.Link className='nav-link' as={NavLink} to="/trips">Trips</Nav.Link>
            <Nav.Link className='nav-link' as={NavLink} to="/auth">Login</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;