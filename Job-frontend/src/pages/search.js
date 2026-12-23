import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Modal,
  Row,
  Spinner,
} from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import NavbarSystem from "../components/navbar";
import Footer from "../components/footer";
import { finlandCities } from "../data";
import getJobImageUrl from "../utils/jobImage";

const jobsEndpoint = "http://localhost:3001/api/v1/get/jobs";

const applicationLink = (instructions) => {
  if (!instructions) return "";
  const match = instructions.match(/(?:https?:\/\/|mailto:)[^\s]+/i);
  if (!match) return "";

  try {
    const url = new URL(match[0]);
    return ["http:", "https:", "mailto:"].includes(url.protocol)
      ? match[0]
      : "";
  } catch {
    return "";
  }
};

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setKeyword(searchParams.get("q") || "");
    setCity(searchParams.get("city") || "");
    setCategory(searchParams.get("category") || "");
  }, [searchParams]);

  useEffect(() => {
    let isMounted = true;
    const fetchJobs = async () => {
      setIsLoading(true);
      setErrorMessage("");
      try {
        const response = await axios.get(jobsEndpoint);
        if (isMounted) setJobs(Array.isArray(response.data) ? response.data : []);
      } catch {
        if (isMounted) {
          setErrorMessage(
            "We couldn't load jobs right now. Please check your connection and try again."
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchJobs();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(
    () =>
      [...new Set(jobs.map((job) => job.category).filter(Boolean))].sort(
        (left, right) => left.localeCompare(right)
      ),
    [jobs]
  );
  const locations = useMemo(
    () =>
      [...new Set([...finlandCities, ...jobs.map((job) => job.location)].filter(Boolean))]
        .sort((left, right) => left.localeCompare(right)),
    [jobs]
  );
  const filteredJobs = useMemo(() => {
    const query = keyword.trim().toLowerCase();
    return jobs.filter((job) => {
      const searchableText = [
        job.job_title,
        job.company,
        job.description,
        job.qualification,
        job.category,
        job.job_type,
        job.location,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return (
        (!query || searchableText.includes(query)) &&
        (!city || job.location?.toLowerCase() === city.toLowerCase()) &&
        (!category || job.category?.toLowerCase() === category.toLowerCase())
      );
    });
  }, [jobs, keyword, city, category]);

  const updateSearch = (event) => {
    event.preventDefault();
    const nextParams = new URLSearchParams();
    if (keyword.trim()) nextParams.set("q", keyword.trim());
    if (city) nextParams.set("city", city);
    if (category) nextParams.set("category", category);
    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setKeyword("");
    setCity("");
    setCategory("");
    setSearchParams({});
  };

  const jobImage = selectedJob ? getJobImageUrl(selectedJob.image) : "";
  const applyUrl = selectedJob
    ? applicationLink(selectedJob.application_instruction)
    : "";

  return (
    <>
      <NavbarSystem />
      <main className="jobs-page">
        <Container>
          <div className="jobs-page-heading">
            <span className="section-eyebrow">OPPORTUNITIES FOR YOU</span>
            <h1>Find your next job</h1>
            <p>Search current openings and find the right fit for your skills.</p>
          </div>

          <Form className="jobs-filter-panel" onSubmit={updateSearch}>
            <Row className="g-3 align-items-end">
              <Col lg={5}>
                <Form.Label htmlFor="job-keyword">Job title or keyword</Form.Label>
                <Form.Control
                  id="job-keyword"
                  type="search"
                  placeholder="Try designer, engineer, or a company"
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                />
              </Col>
              <Col sm={6} lg={2}>
                <Form.Label htmlFor="job-city">Location</Form.Label>
                <Form.Select
                  id="job-city"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                >
                  <option value="">All locations</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col sm={6} lg={2}>
                <Form.Label htmlFor="job-category">Category</Form.Label>
                <Form.Select
                  id="job-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                >
                  <option value="">All categories</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col lg={3} className="d-flex gap-2">
                <Button type="submit" variant="success" className="flex-grow-1">
                  Search
                </Button>
                <Button
                  type="button"
                  variant="outline-secondary"
                  onClick={clearFilters}
                >
                  Clear
                </Button>
              </Col>
            </Row>
          </Form>

          <div className="jobs-results-heading">
            <h2>Open positions</h2>
            {!isLoading && (
              <span>
                {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"}
              </span>
            )}
          </div>

          {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
          {isLoading ? (
            <div className="jobs-state" role="status">
              <Spinner animation="border" variant="success" />
              <span>Loading open positions...</span>
            </div>
          ) : errorMessage ? null : filteredJobs.length ? (
            <Row className="g-4">
              {filteredJobs.map((job) => (
                <Col key={job._id} md={6} xl={4}>
                  <Card className="job-card h-100">
                    {getJobImageUrl(job.image) && (
                      <Card.Img
                        variant="top"
                        src={getJobImageUrl(job.image)}
                        alt=""
                        className="job-card-image"
                      />
                    )}
                    <Card.Body className="d-flex flex-column">
                      <div className="job-card-tags">
                        {job.category && (
                          <Badge bg="success-subtle" text="success">
                            {job.category}
                          </Badge>
                        )}
                        {job.job_type && (
                          <Badge bg="light" text="dark">
                            {job.job_type}
                          </Badge>
                        )}
                      </div>
                      <Card.Title>{job.job_title || "Untitled position"}</Card.Title>
                      <Card.Subtitle className="mb-3 text-muted">
                        {job.company || "Company"}
                        {job.location ? ` · ${job.location}` : ""}
                      </Card.Subtitle>
                      <Card.Text className="job-card-description">
                        {job.description || "Contact the employer for more information."}
                      </Card.Text>
                      <Button
                        variant="outline-success"
                        className="mt-auto"
                        onClick={() => setSelectedJob(job)}
                      >
                        View details
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <div className="jobs-empty-state">
              <div className="jobs-empty-icon" aria-hidden="true">
                <FiSearch />
              </div>
              <h3>No jobs match your search yet</h3>
              <p>Try another keyword or clear your filters to see all openings.</p>
              <Button variant="outline-success" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
        </Container>
      </main>
      <Footer />

      <Modal
        show={Boolean(selectedJob)}
        onHide={() => setSelectedJob(null)}
        centered
      >
        {selectedJob && (
          <>
            {jobImage && (
              <Modal.Header className="job-detail-image">
                <img src={jobImage} alt="" />
              </Modal.Header>
            )}
            <Modal.Header closeButton>
              <Modal.Title>{selectedJob.job_title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p className="fw-semibold">
                {selectedJob.company}
                {selectedJob.location ? ` · ${selectedJob.location}` : ""}
              </p>
              <h3 className="job-detail-label">About the role</h3>
              <p>{selectedJob.description || "No description provided."}</p>
              {selectedJob.qualification && (
                <>
                  <h3 className="job-detail-label">Qualifications</h3>
                  <p>{selectedJob.qualification}</p>
                </>
              )}
              <h3 className="job-detail-label">How to apply</h3>
              <p>
                {selectedJob.application_instruction ||
                  "Contact the employer for application instructions."}
              </p>
            </Modal.Body>
            <Modal.Footer>
              {applyUrl && (
                <Button
                  as="a"
                  href={applyUrl}
                  target={applyUrl.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  variant="success"
                >
                  Apply now
                </Button>
              )}
              <Button variant="outline-secondary" onClick={() => setSelectedJob(null)}>
                Close
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </>
  );
};

export default Search;
