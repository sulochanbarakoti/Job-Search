import React from "react";
import { Col, Container, Image, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../media/logo.jpg";

const Footer = () => {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="g-4 align-items-center">
          <Col md={7}>
            <Link to="/" aria-label="Taitosi home">
              <Image src={logo} alt="Taitosi" id="footer-logo" />
            </Link>
            <p className="site-footer-description">
              Connecting people with opportunities to grow. Find your next role
              or share an opening with job seekers across Finland.
            </p>
          </Col>
          <Col md={5}>
            <nav className="site-footer-links" aria-label="Footer navigation">
              <Link to="/search">Find jobs</Link>
              <Link to="/registration">Create account</Link>
              <Link to="/login">Sign in</Link>
            </nav>
          </Col>
        </Row>
        <Row className="site-footer-bottom">
          <Col>© {new Date().getFullYear()} Taitosi. All rights reserved.</Col>
          <Col className="text-md-end">Opportunities start here.</Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
