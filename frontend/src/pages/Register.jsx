
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Eye,
  EyeOff,
  Leaf,
  Building2,
  Mail,
  Phone,
  Lock,
  FileText
} from "lucide-react";

import api from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    organizationName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    description: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const { confirmPassword, ...registrationData } = formData;

      const response = await api.post(
        "/auth/register",
        registrationData
      );

      if (response.data.success) {
        alert("Organization registered successfully! Please login.");
        navigate("/login");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-brand-panel">
        <div className="register-brand">
          <div className="register-brand-icon">
            <CalendarDays size={25} />
          </div>
          <span>EventFlow</span>
        </div>

        <div className="register-brand-content">
          <div className="register-leaf">
            <Leaf size={28} />
          </div>

          <h1>Start creating unforgettable events.</h1>

          <p>
            Bring your organization, events and participants
            together in one simple platform.
          </p>

          <div className="register-feature">
            <span>01</span>
            <p>Create and manage events</p>
          </div>

          <div className="register-feature">
            <span>02</span>
            <p>Build customized registration forms</p>
          </div>

          <div className="register-feature">
            <span>03</span>
            <p>Track participants and registrations</p>
          </div>
        </div>

        <p className="register-brand-footer">
          Event management made simple.
        </p>
      </div>

      <div className="register-form-panel">
        <div className="register-form-container">
          <div className="register-mobile-logo">
            <CalendarDays size={22} />
            <span>EventFlow</span>
          </div>

          <div className="register-heading">
            <span className="register-eyebrow">GET STARTED</span>
            <h2>Create your organization</h2>
            <p>
              Register your organization to start managing events.
            </p>
          </div>

          {error && (
            <div className="register-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="register-field">
              <label>Organization Name</label>
              <div className="register-input-wrapper">
                <Building2 size={18} />
                <input
                  type="text"
                  name="organizationName"
                  placeholder="Enter organization name"
                  value={formData.organizationName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label>Email Address</label>
              <div className="register-input-wrapper">
                <Mail size={18} />
                <input
                  type="email"
                  name="email"
                  placeholder="organization@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label>Phone Number</label>
              <div className="register-input-wrapper">
                <Phone size={18} />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label>Password</label>
              <div className="register-input-wrapper">
                <Lock size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="register-eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="register-field">
              <label>Confirm Password</label>
              <div className="register-input-wrapper">
                <Lock size={18} />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="register-eye-button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="register-field">
              <label>Description <span>(Optional)</span></label>
              <div className="register-input-wrapper register-textarea-wrapper">
                <FileText size={18} />
                <textarea
                  name="description"
                  placeholder="Tell us about your organization"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                />
              </div>
            </div>

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Organization"}
            </button>
          </form>

          <p className="register-login-link">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
