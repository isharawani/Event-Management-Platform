
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarDays, Eye, EyeOff, Leaf } from "lucide-react";
import api from "../services/api";
import "./Login.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "organization",
        JSON.stringify(response.data.organization)
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-brand-panel">
        <div className="brand-logo">
          <div className="brand-icon">
            <CalendarDays size={25} />
          </div>
          <span>EventFlow</span>
        </div>

        <div className="brand-content">
          <span className="brand-tag">
            <Leaf size={15} /> EVENT MANAGEMENT REIMAGINED
          </span>

          <h1>
            Bring your
            <br />
            events to <span>life.</span>
          </h1>

          <p>
            Plan memorable experiences, manage registrations,
            and grow your event community from one simple platform.
          </p>
        </div>

        <div className="brand-footer">
          © 2026 EventFlow. Made for meaningful experiences.
        </div>
      </div>

      <div className="login-form-panel">
        <div className="login-form-container">
          <div className="mobile-brand">
            <CalendarDays size={25} />
            <span>EventFlow</span>
          </div>

          <div className="login-heading">
            <span className="welcome-label">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your organization details to continue.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && <div className="login-error">{error}</div>}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="signup-prompt">
            Don't have an account?
            <Link to="/register"> Create organization</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
