import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import SearchBar from './SearchBar';

// 1. Destructure props using { }
function NavBar({ searchTerm, setSearchTerm, region, setRegion }) {
  
  // 2. Ensure "search" is a string to prevent .trim() from crashing if undefined
  const haveText = (searchTerm || "").trim().length > 0;
  
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">🌎</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">About</Nav.Link>
          </Nav>


          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} region={region} setRegion={setRegion}/>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
