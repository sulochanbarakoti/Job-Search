import axios from "axios";
import React, { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Container, Image, Row, Spinner } from "react-bootstrap";
import getJobImageUrl from "../utils/jobImage";

const jobsEndpoint = "http://localhost:3001/api/v1/get/jobs";

const DashboardDefault = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let isMounted = true;
    axios
      .get(jobsEndpoint)
      .then((response) => {
        if (isMounted) {
          setJobs(Array.isArray(response.data) ? response.data : []);
        }
      })
      .catch(() => {
        if (isMounted) setErrorMessage("Unable to load job listings.");
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job listing?")) return;
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const response = await axios.delete(
        `http://localhost:3001/api/v1/delete/job/${id}`
      );
      setJobs((previous) => previous.filter((job) => job._id !== id));
      setSuccessMessage(response.data.msg || "Job deleted.");
    } catch (error) {
      setErrorMessage(error.response?.data?.msg || "Unable to delete this job.");
    }
  };

  return (
    <Container className="dashboard-jobs">
      <div className="dashboard-page-heading">
        <span className="section-eyebrow">EMPLOYER TOOLS</span>
        <h1>Manage job listings</h1>
        <p>Review or remove openings posted to Taitosi.</p>
      </div>
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
      {successMessage && <Alert variant="success">{successMessage}</Alert>}

      {isLoading ? (
        <div className="jobs-state" role="status">
          <Spinner animation="border" variant="success" />
          <span>Loading job listings...</span>
        </div>
      ) : jobs.length ? (
        <Row className="g-3">
          {jobs.map((job) => (
            <Col key={job._id} xs={12}>
              <Card className="dashboard-job-card">
                <Row className="g-0 align-items-center">
                  {getJobImageUrl(job.image) && (
                    <Col xs={12} md={2}>
                      <Image
                        src={getJobImageUrl(job.image)}
                        alt=""
                        className="dashboard-job-image"
                      />
                    </Col>
                  )}
                  <Col>
                    <Card.Body>
                      <Card.Title>{job.job_title || "Untitled position"}</Card.Title>
                      <Card.Subtitle className="mb-2 text-muted">
                        {job.company || "Company"}
                        {job.location ? ` · ${job.location}` : ""}
                      </Card.Subtitle>
                      <Card.Text>{job.description}</Card.Text>
                    </Card.Body>
                  </Col>
                  <Col xs={12} md="auto" className="p-3">
                    <Button
                      variant="outline-danger"
                      onClick={() => handleDelete(job._id)}
                    >
                      Delete job
                    </Button>
                  </Col>
                </Row>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div className="jobs-empty-state">
          <h3>No job listings yet</h3>
          <p>Use “Post a job” to publish your first opening.</p>
        </div>
      )}
    </Container>
  );
};

export default DashboardDefault;
