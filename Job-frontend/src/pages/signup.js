import React, { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import logo from "../media/logo.jpg";
import findAJob from "../media/find-a-job.png";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    image: null,
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrorMessage("");
  };

  const handleImageChange = (event) => {
    const image = event.target.files[0] || null;
    setFormData((previous) => ({ ...previous, image }));
    setErrorMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null) payload.append(key, value);
    });

    try {
      const response = await axios.post(
        "http://localhost:3001/api/v1/signup",
        payload
      );
      navigate("/login", {
        state: {
          message: response.data.msg || "Your account has been created. Sign in to get started.",
        },
      });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.msg ||
          "We couldn't create your account. Check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card auth-card-signup" aria-label="Create account">
        <div className="auth-form-panel">
          <Link to="/" className="auth-brand" aria-label="Taitosi home">
            <img src={logo} alt="Taitosi" />
          </Link>
          <div className="auth-heading">
            <span className="auth-eyebrow">A BETTER WAY TO FIND WORK</span>
            <h1>Create your account</h1>
            <p>Join Taitosi and take the next step in your career.</p>
          </div>

          {errorMessage && (
            <Alert variant="danger" className="auth-alert" role="alert">
              {errorMessage}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <div className="auth-field-grid">
              <Form.Group className="auth-field" controlId="signup-fullname">
                <Form.Label>Full name</Form.Label>
                <Form.Control
                  type="text"
                  name="fullname"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="auth-field" controlId="signup-username">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  autoComplete="username"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="auth-field" controlId="signup-email">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
              <Form.Group className="auth-field" controlId="signup-phone">
                <Form.Label>Phone number</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
            </div>
            <Form.Group className="auth-field" controlId="signup-password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="auth-field" controlId="signup-image">
              <Form.Label>Profile photo</Form.Label>
              <Form.Control
                type="file"
                name="image"
                accept=".jpg,.jpeg,.png"
                onChange={handleImageChange}
                required
              />
              <Form.Text className="auth-file-help">
                {formData.image
                  ? `Selected: ${formData.image.name}`
                  : "Choose a JPG or PNG image."}
              </Form.Text>
            </Form.Group>
            <Button
              type="submit"
              variant="success"
              className="auth-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Create account"}
            </Button>
          </Form>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>

        <aside className="auth-visual">
          <div className="auth-visual-copy">
            <span className="auth-visual-label">YOUR CAREER, YOUR WAY</span>
            <h2>Good things happen when you find the right fit.</h2>
            <p>Build your profile and find opportunities made for you.</p>
          </div>
          <img
            className="auth-illustration"
            src={findAJob}
            alt="A job seeker searching for the right opportunity"
          />
          <div className="auth-visual-footer">
            <span className="auth-status-dot" />
            Start your search with Taitosi
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Signup;
