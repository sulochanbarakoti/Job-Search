import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Card, Col, Container, Row, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import getJobImageUrl from "../utils/jobImage";

const Topworker = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    axios
      .get("http://localhost:3001/api/v1/get/jobs")
      .then((response) => {
        if (isMounted) {
          setJobs(Array.isArray(response.data) ? response.data.slice(0, 3) : []);
        }
      })
      .catch(() => {
        if (isMounted) setHasError(true);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="featured-jobs-section">
      <Container>
        <div className="section-heading-row">
          <div>
            <span className="section-eyebrow">FRESH OPPORTUNITIES</span>
            <h2>Recently added jobs</h2>
            <p>Explore a few of the latest openings from employers.</p>
          </div>
          <Button as={Link} to="/search" variant="outline-success">
            Browse all jobs
          </Button>
        </div>

        {isLoading ? (
          <div className="jobs-state" role="status">
            <Spinner animation="border" size="sm" variant="success" />
            <span>Loading jobs...</span>
          </div>
        ) : hasError ? (
          <p className="text-danger" role="alert">
            Jobs are temporarily unavailable. Please try browsing all jobs again.
          </p>
        ) : jobs.length ? (
          <Row className="g-4">
            {jobs.map((job) => (
              <Col key={job._id} md={6} lg={4}>
                <Card className="job-card featured-job-card h-100">
                  {getJobImageUrl(job.image) && (
                    <Card.Img
                      variant="top"
                      src={getJobImageUrl(job.image)}
                      alt=""
                      className="job-card-image"
                    />
                  )}
                  <Card.Body className="d-flex flex-column">
                    <span className="job-card-category">
                      {job.category || "New opportunity"}
                    </span>
                    <Card.Title>{job.job_title || "Untitled position"}</Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">
                      {job.company || "Company"}
                      {job.location ? ` · ${job.location}` : ""}
                    </Card.Subtitle>
                    <Card.Text className="job-card-description">
                      {job.description || "Contact the employer for more details."}
                    </Card.Text>
                    <Button
                      as={Link}
                      to={`/search?q=${encodeURIComponent(job.job_title || "")}`}
                      variant="outline-success"
                      className="mt-auto"
                    >
                      View opening
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div className="jobs-empty-inline">
            <p>No positions have been posted yet. Check back soon.</p>
            <Button as={Link} to="/search" variant="outline-success">
              Explore jobs
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
};

export default Topworker;
