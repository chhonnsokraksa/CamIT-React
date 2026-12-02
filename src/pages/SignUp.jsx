import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import LogoIMg from "../img/camit_library_logo.png";

export default function SignUp() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    try {
      registerUser({ fullName, email, password });
      navigate("/allcourses");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-wrapper min-vh-100 d-flex align-items-center justify-content-center p-3 p-md-4">
      <div
        className="auth-card shadow-lg overflow-hidden position-relative w-100"
        style={{ maxWidth: "940px", borderRadius: "24px" }}
      >
        {/* Close (X) Button */}
        <Link
          to="/"
          aria-label="Close"
          className="auth-close-btn rounded-circle d-inline-flex align-items-center justify-content-center position-absolute text-decoration-none"
          style={{
            top: "20px",
            right: "20px",
            width: "36px",
            height: "36px",
            zIndex: 10,
          }}
        >
          <i className="bi bi-x-lg" style={{ fontSize: "0.85rem" }}></i>
        </Link>

        <div className="row g-0 align-items-stretch">
          {/* Left Blue Curved Wave Panel */}
          <div
            className="col-lg-6 d-none d-lg-flex flex-column justify-content-between position-relative text-white p-5"
            style={{
              background: "linear-gradient(160deg, #0284c7 0%, #0077c8 100%)",
              minHeight: "560px",
            }}
          >
            {/* Brand Pill */}
            <div style={{ zIndex: 2 }}>
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.16)" }}
              >
                <img
                  src={LogoIMg}
                  alt="CamIT Library"
                  style={{ width: "32px", height: "32px", borderRadius: "8px" }}
                />
                <span className="fw-bold fs-6 text-white">CamIT Library</span>
              </div>
            </div>

            {/* Headline */}
            <div className="my-4 pe-4" style={{ zIndex: 2 }}>
              <h2 className="fw-bold lh-sm mb-0" style={{ fontSize: "1.85rem" }}>
                Start Your Journey!
                <br />
                Master In-Demand
                <br />
                Tech Skills.
              </h2>
            </div>

            {/* Learning Graphic Card */}
            <div style={{ zIndex: 2 }} className="pe-4">
              <div
                className="p-3 rounded-4 d-flex align-items-center gap-3"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.14)",
                  backdropFilter: "blur(6px)",
                }}
              >
                <div
                  className="bg-white text-primary rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: "52px", height: "52px", fontSize: "1.5rem" }}
                >
                  <i className="bi bi-mortarboard-fill"></i>
                </div>
                <div>
                  <div className="fw-semibold small">
                    Free Student Membership
                  </div>
                  <div
                    className="text-white-50"
                    style={{ fontSize: "0.78rem" }}
                  >
                    Enroll in courses &amp; build real projects
                  </div>
                </div>
              </div>
            </div>

            {/* Curved Wave Divider on Right Edge */}
            <svg
              viewBox="0 0 120 600"
              preserveAspectRatio="none"
              className="position-absolute top-0 end-0 h-100"
              style={{ width: "85px", zIndex: 1, pointerEvents: "none" }}
            >
              <path
                d="M75,0 C15,150 115,300 45,450 C15,520 55,575 75,600 L120,600 L120,0 Z"
                className="auth-wave-mid"
              />
              <path
                d="M95,0 C45,150 125,300 68,450 C42,520 75,575 95,600 L120,600 L120,0 Z"
                className="auth-wave-front"
              />
            </svg>
          </div>

          {/* Right Form Panel */}
          <div className="col-lg-6 d-flex align-items-center auth-form-panel p-4 p-sm-5">
            <div className="w-100 py-2 px-md-2">
              <h2 className="fw-bold mb-1">Sign Up</h2>
              <p className="text-muted small mb-4">
                Create a student account to start learning today.
              </p>

              {error && (
                <div className="alert alert-danger py-2 small" role="alert">
                  <i className="bi bi-exclamation-circle me-1"></i> {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold small">
                    Full Name
                  </label>
                  <div className="input-group auth-input-group">
                    <span className="input-group-text border-end-0">
                      <i className="bi bi-person"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0 ps-1"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold small">
                    Email Address
                  </label>
                  <div className="input-group auth-input-group">
                    <span className="input-group-text border-end-0">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control border-start-0 ps-1"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold small">
                    Password
                  </label>
                  <div className="input-group auth-input-group">
                    <span className="input-group-text border-end-0">
                      <i className="bi bi-lock"></i>
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control border-start-0 border-end-0 ps-1"
                      style={{ borderRadius: 0 }}
                      placeholder="Min. 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      <i
                        className={`bi ${
                          showPassword ? "bi-eye-slash" : "bi-eye"
                        }`}
                      ></i>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 rounded-pill py-2 fw-semibold shadow-sm"
                  style={{ backgroundColor: "#1d9bf0", borderColor: "#1d9bf0" }}
                >
                  Create Account <i className="bi bi-arrow-right ms-1"></i>
                </button>
              </form>

              <p className="text-center small text-muted mt-4 mb-0">
                Already have an account?{" "}
                <Link
                  to="/sign-in"
                  className="fw-semibold text-decoration-none"
                  style={{ color: "#1d9bf0" }}
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}