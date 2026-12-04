import React, { useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

function Login() {
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/login`, {
        username,
        password,
      });
      window.location.assign(
        process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001"
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.error ||
          `Unable to log in: ${requestError.message}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Log in to MarketDesk</h1>
        <p className="auth-card__intro">Continue exploring your demo workspace.</p>
        {location.state?.signupComplete && (
          <p className="form-success" role="status">Account created. You can now log in.</p>
        )}
        <form onSubmit={handleLogin}>
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button--primary auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
        </form>
        <p className="auth-card__switch">
          New here? <Link to="/signup">Create a demo account</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
