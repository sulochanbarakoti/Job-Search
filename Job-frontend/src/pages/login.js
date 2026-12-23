import React, { useContext, useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import logo from "../media/logo.jpg";
import findAJob from "../media/find-a-job.png";

const Login = () => {
  const { setUserData, setMyToken, setIsAdmin } = useContext(UserContext);
  const [userDetail, setUserDetail] = useState({ username: "", password: "" });
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUserDetail((previous) => ({ ...previous, [name]: value }));
    setErrorMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await axios.post(
        "http://localhost:3001/api/v1/login",
        userDetail
      );
      const { user } = response.data;
      setIsAdmin(user.admin);
      setUserData(user.username);
      setMyToken(response.data.token || "");
      navigate(user.admin ? "/dashboard" : "/");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.msg ||
          "We couldn't sign you in. Check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card" aria-label="Sign in">
        <div className="auth-form-panel">
          <Link to="/" className="auth-brand" aria-label="Taitosi home">
            <img src={logo} alt="Taitosi" />
          </Link>
          <div className="auth-heading">
            <span className="auth-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Welcome back</h1>
            <p>Sign in to continue your job search.</p>
          </div>

          {location.state?.message && (
            <Alert variant="success" className="auth-alert">
              {location.state.message}
            </Alert>
          )}
          {errorMessage && (
            <Alert variant="danger" className="auth-alert" role="alert">
              {errorMessage}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="auth-field" controlId="login-username">
              <Form.Label>Email or username</Form.Label>
              <Form.Control
                type="text"
                name="username"
                autoComplete="username"
                placeholder="you@example.com"
                value={userDetail.username}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="auth-field" controlId="login-password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={userDetail.password}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Button
              type="submit"
              variant="success"
              className="auth-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </Form>
          <p className="auth-switch">
            New to Taitosi? <Link to="/registration">Create an account</Link>
          </p>
        </div>

        <aside className="auth-visual">
          <div className="auth-visual-copy">
            <span className="auth-visual-label">MAKE YOUR MOVE</span>
            <h2>Find work that moves you forward.</h2>
            <p>Discover opportunities and connect with your next team.</p>
          </div>
          <img
            className="auth-illustration"
            src={findAJob}
            alt="A job seeker searching for the right opportunity"
          />
          <div className="auth-visual-footer">
            <span className="auth-status-dot" />
            Your next opportunity is out there
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Login;
