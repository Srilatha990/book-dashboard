import React from "react";
import { Navbar as BSNavbar, Container } from "react-bootstrap";

const Navbar = () => {
  return (
    <BSNavbar bg="dark" variant="dark" expand="lg">
      <Container fluid>
        <BSNavbar.Brand href="/">Book Dashboard</BSNavbar.Brand>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
