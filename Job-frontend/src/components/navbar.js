import React, { useContext } from "react";
import { Button, Container, Image, Nav, Navbar } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import logo from "../media/logo.jpg";
import { UserContext } from "../context/userContext";

const NavbarSystem = () => {
  const {
    userData,
    setUserData,
    setMyToken,
    isAdmin,
    setIsAdmin,
  } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUserData("");
    setMyToken("");
    setIsAdmin(false);
    navigate("/");
  };

  return (
    <Navbar id="navbar-system" expand="lg" className="site-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" aria-label="Taitosi home">
          <Image src={logo} alt="Taitosi" className="site-logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navigation" />
        <Navbar.Collapse id="main-navigation">
          <Nav className="ms-auto align-items-lg-center gap-lg-3">
            <Nav.Link as={Link} to="/search">
              Find jobs
            </Nav.Link>
            {isAdmin && (
              <Nav.Link as={Link} to="/dashboard">
                Dashboard
              </Nav.Link>
            )}
            {userData ? (
              <>
                <span className="site-user-name">Hi, {userData}</span>
                <Button variant="outline-success" onClick={handleLogout}>
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">
                  Sign in
                </Nav.Link>
                <Button
                  as={Link}
                  to="/registration"
                  variant="success"
                  className="site-nav-cta"
                >
                  Create account
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarSystem;
