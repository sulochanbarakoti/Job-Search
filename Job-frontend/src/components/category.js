import React from "react";
import { Button, Col, Container, Image, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import jobImage from "../media/find-a-job.png";
import { jobsCategories } from "../data";

const Category = () => {
  return (
    <section className="popular-roles-section">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={7}>
            <span className="section-eyebrow">EXPLORE THE POSSIBILITIES</span>
            <h2>Discover work that fits your skills.</h2>
            <p className="popular-roles-intro">
              Start with a role you're interested in. Your next opportunity may
              be closer than you think.
            </p>
            <div className="popular-role-list">
              {jobsCategories.map((category) => (
                <Button
                  key={category}
                  as={Link}
                  to={`/search?q=${encodeURIComponent(category)}`}
                  variant="outline-success"
                >
                  {category}
                </Button>
              ))}
            </div>
          </Col>
          <Col lg={5} className="text-center">
            <Image
              src={jobImage}
              alt="Explore job opportunities"
              fluid
              className="popular-roles-illustration"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Category;
