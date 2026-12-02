import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import LogoIMg from "../img/camit_library_logo.png";
import { getCurrentUser, logoutUser } from "../services/authService";

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getCurrentUser());
  const [menuOpen, setMenuOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("camitlibrary_theme");
    return (
      saved ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
    );
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("camitlibrary_theme", theme);
  }, [theme]);

  useEffect(() => {
    setUser(getCurrentUser());
    setMenuOpen(false);
  }, [pathname, hash]);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  function handleLogout() {
    logoutUser();
    setUser(null);
    setMenuOpen(false);
    navigate("/");
  }

  const isHomeSection = (sectionHash) =>
    pathname === "/" && hash === sectionHash;

  return (
    <>
      <header className="camit-nav-wrap sticky-top">
        <div className="container">
          <nav className="navbar navbar-expand-lg camit-navbar flex-nowrap">
            {/* Brand Logo */}
            <Link
              className="navbar-brand d-flex align-items-center gap-1 gap-sm-2 me-1 text-nowrap"
              to="/"
            >
              <img
                src={LogoIMg}
                alt="CamIT Library Logo"
                style={{ width: "36px", height: "36px", borderRadius: "10px" }}
              />
              <span>
                CamIT <span className="brand-accent">Library</span>
              </span>
            </Link>

            {/* Mobile Right Controls (Theme + Sign In/User + Toggle) */}
            <div className="d-flex d-lg-none align-items-center gap-1 gap-sm-2 ms-auto flex-shrink-0">
              <button
                type="button"
                className="btn-dark-toggle"
                aria-label="Toggle dark mode"
                onClick={toggleTheme}
              >
                <i
                  className={`bi ${
                    theme === "dark" ? "bi-sun-fill text-warning" : "bi-moon-fill"
                  }`}
                ></i>
              </button>

              {user ? (
                <div className="dropdown">
                  <button
                    className="btn btn-outline-primary btn-sm rounded-pill px-2 fw-semibold dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="bi bi-person-circle me-1"></i>
                    {user.fullName.split(" ")[0]}
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                    {user.role === "admin" && (
                      <li>
                        <Link className="dropdown-item" to="/admin">
                          <i className="bi bi-speedometer2 me-2"></i>Admin Panel
                        </Link>
                      </li>
                    )}
                    <li>
                      <Link className="dropdown-item" to="/my-courses">
                        <i className="bi bi-journal-bookmark me-2"></i>My Courses
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        <i className="bi bi-box-arrow-right me-2"></i>Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <Link
                  to="/sign-in"
                  className="btn btn-primary btn-sm rounded-pill px-3 fw-semibold"
                >
                  Sign In <i className="bi bi-arrow-right ms-1"></i>
                </Link>
              )}

              <button
                className="btn-nav-toggle"
                type="button"
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
              </button>
            </div>

            {/* Desktop Links */}
            <div className="collapse navbar-collapse d-none d-lg-flex">
              <ul className="navbar-nav mx-auto align-items-center">
                <li className="nav-item">
                  <Link
                    className={`nav-link${
                      pathname === "/" && !hash ? " active" : ""
                    }`}
                    to="/"
                  >
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/allcourses">
                    All Courses
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/study">
                    Study Tools
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/roadmap">
                    Road Map
                  </NavLink>
                </li>
                <li className="nav-item">
                  <Link
                    className={`nav-link${
                      isHomeSection("#about") ? " active" : ""
                    }`}
                    to="/#about"
                  >
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className={`nav-link${
                      isHomeSection("#feedback") ? " active" : ""
                    }`}
                    to="/#feedback"
                  >
                    Feedback
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className={`nav-link${
                      isHomeSection("#blog") || pathname.startsWith("/blog")
                        ? " active"
                        : ""
                    }`}
                    to="/#blog"
                  >
                    Blog
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className={`nav-link${
                      isHomeSection("#contact") ? " active" : ""
                    }`}
                    to="/#contact"
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              {/* Desktop Right Controls */}
              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  className="btn-dark-toggle"
                  aria-label="Toggle dark mode"
                  onClick={toggleTheme}
                >
                  <i
                    className={`bi ${
                      theme === "dark"
                        ? "bi-sun-fill text-warning"
                        : "bi-moon-fill"
                    }`}
                  ></i>
                </button>

                {user ? (
                  <div className="dropdown">
                    <button
                      className="btn btn-outline-primary rounded-pill px-3 py-1 fw-semibold dropdown-toggle"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <i className="bi bi-person-circle me-1"></i>
                      {user.fullName.split(" ")[0]}
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                      {user.role === "admin" && (
                        <li>
                          <Link className="dropdown-item" to="/admin">
                            <i className="bi bi-speedometer2 me-2"></i>Admin Panel
                          </Link>
                        </li>
                      )}
                      <li>
                        <Link className="dropdown-item" to="/my-courses">
                          <i className="bi bi-journal-bookmark me-2"></i>My
                          Courses
                        </Link>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <button
                          className="dropdown-item text-danger"
                          onClick={handleLogout}
                        >
                          <i className="bi bi-box-arrow-right me-2"></i>Sign Out
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <Link to="/sign-in" className="btn btn-primary">
                    Sign In <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                )}
              </div>
            </div>
          </nav>

          {/* Mobile Floating Dropdown Card */}
          {menuOpen && (
            <div className="camit-mobile-menu d-lg-none shadow-lg">
              <ul className="list-unstyled mb-0">
                <li>
                  <Link
                    className={`mobile-menu-link${
                      pathname === "/" && !hash ? " active" : ""
                    }`}
                    to="/"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-house-door me-2"></i>Home
                  </Link>
                </li>
                <li>
                  <NavLink
                    className="mobile-menu-link"
                    to="/allcourses"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-collection-play me-2"></i>All Courses
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className="mobile-menu-link"
                    to="/study"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-tools me-2"></i>Study Tools
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className="mobile-menu-link"
                    to="/roadmap"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-signpost-split me-2"></i>Road Map
                  </NavLink>
                </li>
                <li>
                  <Link
                    className={`mobile-menu-link${
                      isHomeSection("#about") ? " active" : ""
                    }`}
                    to="/#about"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-info-circle me-2"></i>About
                  </Link>
                </li>
                <li>
                  <Link
                    className={`mobile-menu-link${
                      isHomeSection("#feedback") ? " active" : ""
                    }`}
                    to="/#feedback"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-chat-quote me-2"></i>Feedback
                  </Link>
                </li>
                <li>
                  <Link
                    className={`mobile-menu-link${
                      isHomeSection("#blog") || pathname.startsWith("/blog")
                        ? " active"
                        : ""
                    }`}
                    to="/#blog"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-journal-richtext me-2"></i>Blog
                  </Link>
                </li>
                <li>
                  <Link
                    className={`mobile-menu-link${
                      isHomeSection("#contact") ? " active" : ""
                    }`}
                    to="/#contact"
                    onClick={() => setMenuOpen(false)}
                  >
                    <i className="bi bi-envelope me-2"></i>Contact
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </header>

      {/* Tap-outside Backdrop for Mobile Menu */}
      {menuOpen && (
        <div
          className="camit-mobile-backdrop d-lg-none"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}