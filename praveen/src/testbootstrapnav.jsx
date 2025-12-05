import React from 'react';
import { Link } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './testbootstrapnav.css';

function ColorSchemesExample() {
  return (
    <>
      {/* 🔥 Black and Gold Header */}
    

      <Navbar bg="dark" data-bs-theme="dark" expand="lg" className="custom-navbar">
        <Container>
          <Navbar.Brand href="#home" className="brand-text"> TOYS CARS</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">

             <Link to="/Home"><p className="nav-link-custom">Home</p></Link>
             <Link to="/testaboutgrid"><p className="nav-link-custom">About</p></Link>
             <Link to="/testgridproduct"><p className="nav-link-custom">Product</p></Link>
             <Link to="/testblog"><p className="nav-link-custom">Blog</p></Link>
             <Link to="/testdefaultprops"><p className="nav-link-custom">New Toys</p></Link>
             <Link to="/contactform"><p className="nav-link-custom">Contact Us</p></Link>
             <Link to="/signin"><p className="nav-link-custom">Signin</p></Link>



              
            
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
        <div className="gold-header">
        <h1>TOYS CARS</h1>
      </div>
    </>
  );
}

export default ColorSchemesExample;
