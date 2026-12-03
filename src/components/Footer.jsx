import { useState } from "react";
import { Link } from "react-router-dom";
import LogoIMg from "../img/camit_library_logo.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4 pb-4">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <h5 className="d-flex align-items-center gap-2">
              <img
                src={LogoIMg}
                alt="CamIT Library Logo"
                style={{ width: "30px", height: "30px", borderRadius: "8px" }}
              />
              <span>
                CamIT <span className="brand-accent">Library</span>
              </span>
            </h5>
            <p className="small text-secondary mb-3">
              Empowering learners with practical, mentor-led courses and
              real-world projects.
            </p>
            <div className="social-icons">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <i className="bi bi-youtube"></i>
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <i className="bi bi-telegram"></i>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Platform */}
          <div className="col-lg-2 col-md-6 col-6">
            <h5>Platform</h5>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link to="/allcourses">Courses</Link>
              </li>
              <li>
                <Link to="/study">Study Tools</Link>
              </li>
              <li>
                <Link to="/roadmap">Road Map</Link>
              </li>
              <li>
                <Link to="/#about">About Us</Link>
              </li>
              <li>
                <Link to="/#blog">Blog</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-2 col-md-6 col-6">
            <h5>Categories</h5>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link to="/allcourses?category=Web+Development">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/allcourses?category=Design">Design UX/UI</Link>
              </li>
              <li>
                <Link to="/allcourses?category=Programming">Programming</Link>
              </li>
              <li>
                <Link to="/allcourses?category=Cybersecurity">
                  Cybersecurity
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-lg-2 col-md-6 col-6">
            <h5>Legal</h5>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <Link to="/#contact">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/#contact">Terms of Service</Link>
              </li>
              <li>
                <Link to="/#contact">Cookie Policy</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-2 col-md-6 col-12">
            <h5>Newsletter</h5>
            <p className="small text-secondary mb-2">
              Subscribe for new courses &amp; learning tips.
            </p>
            <form onSubmit={handleSubscribe} className="input-group input-group-sm">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="btn btn-primary"
                aria-label="Subscribe"
              >
                <i className="bi bi-arrow-right"></i>
              </button>
            </form>
            {subscribed && (
              <small className="text-info d-block mt-1">
                Subscribed! Thank you.
              </small>
            )}
          </div>
        </div>

        <hr />
        <div className="d-flex flex-wrap justify-content-between align-items-center small text-secondary gap-2 pt-2">
          <span>&copy; 2026 CamIT Library. All rights reserved.</span>
          <span>
            Designed with <span className="text-danger">&hearts;</span> in Phnom
            Penh, Cambodia
          </span>
        </div>
      </div>
    </footer>
  );
}