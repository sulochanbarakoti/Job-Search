import axios from "axios";
import React, { useEffect, useState } from "react";
import { Alert, Button, Col, Container, Form, Row } from "react-bootstrap";

const emptyForm = {
  job_title: "",
  company: "",
  open_date: "",
  close_date: "",
  description: "",
  qualification: "",
  application_instruction: "",
  job_type: "",
  location: "",
  category: "",
  job_level: "",
  image: null,
};

const AddJobForm = () => {
  const [validated, setValidated] = useState(false);
  const [categories, setCategories] = useState([]);
  const [cities, setCities] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [optionsError, setOptionsError] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [categoryResponse, cityResponse] = await Promise.all([
          axios.get("http://localhost:3001/api/v1/add/category"),
          axios.get("http://localhost:3001/api/v1/add/city"),
        ]);
        setCategories(categoryResponse.data);
        setCities(cityResponse.data);
      } catch {
        setOptionsError(
          "Categories and locations couldn't be loaded. Please refresh and try again."
        );
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrorMessage("");
    setMessage("");
  };

  const handleFileChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      image: event.target.files[0] || null,
    }));
    setErrorMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    setValidated(true);
    setMessage("");
    setErrorMessage("");

    const form = event.currentTarget;
    if (!form.checkValidity()) return;

    setIsSubmitting(true);
    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null) payload.append(key, value);
    });

    try {
      const response = await axios.post(
        "http://localhost:3001/api/v1/create/job",
        payload
      );
      setMessage(response.data.msg || "Job added successfully.");
      setFormData(emptyForm);
      setValidated(false);
      form.reset();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.msg || "Unable to add this job. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container className="job-editor">
      <div className="job-editor-heading">
        <span className="section-eyebrow">EMPLOYER TOOLS</span>
        <h1>Post a job</h1>
        <p>Share an opportunity with job seekers on Taitosi.</p>
      </div>
      {optionsError && <Alert variant="danger">{optionsError}</Alert>}
      {message && <Alert variant="success">{message}</Alert>}
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Job title</Form.Label>
              <Form.Control
                name="job_title"
                value={formData.job_title}
                onChange={handleChange}
                placeholder="e.g. Software Developer"
                required
              />
              <Form.Control.Feedback type="invalid">
                Enter a job title.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Company</Form.Label>
              <Form.Control
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company name"
                required
              />
              <Form.Control.Feedback type="invalid">
                Enter a company name.
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Opening date</Form.Label>
              <Form.Control
                type="date"
                name="open_date"
                value={formData.open_date}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Closing date</Form.Label>
              <Form.Control
                type="date"
                name="close_date"
                value={formData.close_date}
                onChange={handleChange}
                min={formData.open_date || undefined}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Category</Form.Label>
              <Form.Select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Choose a category</option>
                {categories.map((item) => (
                  <option key={item._id} value={item.category}>
                    {item.category}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Location</Form.Label>
              <Form.Select
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              >
                <option value="">Choose a location</option>
                {cities.map((item) => (
                  <option key={item._id} value={item.city}>
                    {item.city}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Employment type</Form.Label>
              <Form.Select
                name="job_type"
                value={formData.job_type}
                onChange={handleChange}
                required
              >
                <option value="">Choose employment type</option>
                <option value="part-time">Part time</option>
                <option value="full-time">Full time</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group>
              <Form.Label>Experience level</Form.Label>
              <Form.Select
                name="job_level"
                value={formData.job_level}
                onChange={handleChange}
                required
              >
                <option value="">Choose experience level</option>
                <option value="intern">Intern</option>
                <option value="junior">Junior</option>
                <option value="senior">Senior</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Job description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the role and responsibilities"
                required
              />
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Qualifications</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                placeholder="List the skills and experience needed"
                required
              />
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Application instructions</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="application_instruction"
                value={formData.application_instruction}
                onChange={handleChange}
                placeholder="Provide an application URL or contact details"
                required
              />
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Job image</Form.Label>
              <Form.Control
                type="file"
                name="image"
                accept="image/*"
                onChange={handleFileChange}
                required
              />
            </Form.Group>
          </Col>
          <Col xs={12}>
            <Button
              type="submit"
              variant="success"
              className="w-100"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Publishing..." : "Publish job"}
            </Button>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default AddJobForm;
