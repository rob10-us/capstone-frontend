import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useAuth } from "./AuthContext";

import "./Auth.css";

/** A form that allows users to log into an existing account. */
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const onLogin = async (formData) => {
    setError(null);

    const username = formData.get("username");
    const password = formData.get("password");
    try {
      await login({ username, password });
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-visual">
        <p>Caravan Login/Create Account Image</p>
        <div className="auth-caption">
          <p>The Sahara - 1352</p>
          <h2>Saltbound</h2>
        </div>
      </div>

      <div className="auth-content">
        <h1>Log in to your account</h1>
        <p>Log in to start your journey</p>

        <form action={onLogin} className="auth-form">
          <label>
            Username
            <input type="text" name="username" required />
          </label>

          <label>
            Password
            <input type="password" name="password" required />
          </label>

          <button type="submit">Login</button>
          {error && <output>{error}</output>}
        </form>

        <div className="auth-links">
          <Link to="/">Back to Title Screen</Link>
          <Link to="/register">Create an Account</Link>
        </div>
      </div>
    </section>
  );
}
