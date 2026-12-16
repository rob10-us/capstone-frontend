import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { useAuth } from "./AuthContext";

import "./Auth.css";

/** A form that allows users to register for a new account */
export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const onRegister = async (formData) => {
    setError(null);

    const username = formData.get("username");
    const password = formData.get("password");
    try {
      await register({ username, password });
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
        <h1>Register for an account</h1>
        <p>Create an account to begin your journey.</p>

        <form action={onRegister} className="auth-form">
          <label>
            Username
            <input type="text" name="username" required />
          </label>

          <label>
            Password
            <input type="password" name="password" required />
          </label>

          <button type="submit">Register</button>
          {error && <output>{error}</output>}
        </form>

        <div className="auth-links">
          <Link to="/">Back to Title Screen</Link>
          <Link to="/login">Already have an account? Log in here.</Link>
        </div>
      </div>
    </section>
  );
}
