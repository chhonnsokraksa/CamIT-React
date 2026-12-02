import { Link } from "react-router-dom";

const columns = [
  {
    title: "Platform",
    links: [
      ["Courses", "#courses"],
      ["Study Tools", "/study"],
      ["About Us", "#about"],
      ["Blog", "#blog"],
    ],
  },
  {
    title: "Categories",
    links: [
      ["Web Development", "#courses"],
      ["Design UX/UI", "#courses"],
      ["Programming", "#courses"],
      ["Cybersecurity", "#courses"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy Policy", "#"],
      ["Terms of Service", "#"],
      ["Cookie Policy", "#"],
    ],
  },
];

const socials = ["bi-facebook", "bi-youtube", "bi-telegram", "bi-linkedin"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="brand-logo-circle-sm">
                <i className="bi bi-mortarboard-fill"></i>
              </span>
              <h5 className="mb-0">
                I-<span style={{ color: "#3b82f6" }}>Learning</span>
              </h5>
            </div>
            <p>
              Empowering learners with practical, mentor-led courses and
              real-world projects.
            </p>
            <div className="social-icons">
              {socials.map((s) => (
                <a
                  href="#"
                  key={s}
                >
                  <i className={`bi ${s}`}></i>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div
              className="col-6 col-lg-2"
              key={col.title}
            >
              <h5>{col.title}</h5>
              <ul className="list-unstyled">
                {col.links.map(([label, href]) => (
                  <li
                    className="mb-2"
                    key={label}
                  >
                    {href === "#" ? (
                      <a href="#">{label}</a>
                    ) : href.startsWith("/") ? (
                      <Link to={href}>{label}</Link>
                    ) : (
                      <Link to={{ pathname: "/", hash: href }}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-sm-6 col-lg-2">
            <h5>Newsletter</h5>
            <p className="small">
              Subscribe for new courses &amp; learning tips.
            </p>
            <div className="input-group">
              <input
                type="email"
                className="form-control form-control-sm"
                placeholder="Email"
                style={{ borderRadius: ".5rem 0 0 .5rem" }}
              />
              <button
                className="btn btn-primary btn-sm"
                style={{ borderRadius: "0 .5rem .5rem 0" }}
              >
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <small>&copy; 2026 CamIT Library. All rights reserved.</small>
          <small>
            Designed with <i className="bi bi-heart-fill text-danger"></i> in
            Phnom Penh, Cambodia
          </small>
        </div>
      </div>
    </footer>
  );
}
