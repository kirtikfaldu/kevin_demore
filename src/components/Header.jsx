import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import logo from "../assets/images/logo.png";

const Header = () => {
  return (
    <Navbar expand="lg" className="py-3 bg-white shadow-sm">
      <Container>

        {/* LOGO */}
        <Navbar.Brand href="/">
          <img
            src={logo}
            alt="BizzBox Logo"
            height="40"
            className="d-inline-block align-top"
          />
        </Navbar.Brand>

        {/* MOBILE TOGGLE */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* MENU + BUTTON */}
        <Navbar.Collapse id="basic-navbar-nav">
          <div className="d-flex align-items-center w-100">

            {/* MENU — logo ke side */}
            <Nav className="ms-4 d-flex align-items-center gap-3">
              <Nav.Link href="#home" className="fw-semibold text-dark">Home</Nav.Link>
              <Nav.Link href="#services" className="fw-semibold text-dark">Services</Nav.Link>
              <Nav.Link href="#about" className="fw-semibold text-dark">About</Nav.Link>
              <Nav.Link href="#pricing" className="fw-semibold text-dark">Pricing</Nav.Link>
              <Nav.Link href="#blogs" className="fw-semibold text-dark">Blogs</Nav.Link>
              <Nav.Link href="#contact" className="fw-semibold text-dark">Contact</Nav.Link>
            </Nav>

            {/* BUTTON — right side */}
            <div className="ms-auto">
              <Button variant="primary" className="px-4 py-2 rounded-pill fw-semibold">
                Get Started
              </Button>
            </div>

          </div>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default Header;
