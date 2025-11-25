"use client";
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container"; 
import Form from "react-bootstrap/Form"; 
import Nav from "react-bootstrap/Nav"; 
import Navbar from "react-bootstrap/Navbar";
import styles from "./navbarComponent.module.css";
import { useRouter } from 'next/navigation';

function NavbarComponent() {
  const router = useRouter();

  return (
    <Navbar expand="lg" className="bg-body-tertiary px-4 py-3">
      <Container fluid >
        <Navbar.Brand href="#">Sebuah Website</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll"> 
          <Nav
            className={`justify-content-center me-auto my-2 my-lg-0 ${styles.navLinks}`}
            style={{ maxHeight: "100px", width: '100%', margin: 'auto' }}
            navbarScroll
          >
            <Nav.Link onClick={() => router.push('/')}>Beranda</Nav.Link>
            <Nav.Link onClick={() => router.push('/explore')}>Eksplor</Nav.Link>
            <Nav.Link onClick={() => router.push('/wishlist')}>Destinasi Impian</Nav.Link>   
            <Nav.Link onClick={() => router.push('/wishlist/add')}>Tambahkan Destinasi</Nav.Link>   
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
} 

export default NavbarComponent;