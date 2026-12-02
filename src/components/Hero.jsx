import heroIMG from "../img/hero_image.jpg";
const stats = [
  { icon: "bi-book-fill text-primary", value: "200", label: "Courses" },
  {
    icon: "bi-people-fill text-accent-pink",
    value: "1K+",
    label: "Students",
  },
  {
    icon: "bi-person-workspace text-primary",
    value: "100+",
    label: "Instructors",
  },
  { icon: "bi-star-fill text-warning", value: "4.8", label: "Rating" },
];

const features = [
  {
    icon: "bi-book-fill",
    title: "Expert-Led Courses",
    text: "Learn from industry professionals",
  },
  {
    icon: "bi-pencil-square",
    title: "Real-World Projects",
    text: "Build projects for your portfolio",
  },
  {
    icon: "bi-phone-fill",
    title: "Learn Anywhere",
    text: "Access on any device, anytime",
  },
  {
    icon: "bi-award-fill",
    title: "Certificate of Completion",
    text: "Boost your career with verified certs",
  },
];

export default function Hero() {
  return (
    <section
      className="hero-section"
      id="hero"
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <span className="badge badge-hero mb-3">
              🎓 #1 E-Learning Platform In Cambodia
            </span>
            <h1>
              Master <span className="text-gradient">{"In\u2011Demand"}</span>{" "}
              Skills.
              <br />
              Learn From Industry Experts.
            </h1>
            <p className="lead mt-3">
              Practical, mentor-led courses with real-world projects. <br />
              Learn at your own pace and earn certificates that matter.
            </p>

            <div className="d-flex gap-3 mt-4 flex-wrap">
              <a
                href="#courses"
                className="btn btn-primary btn-lg rounded-pill"
              >
                Explore Courses
              </a>
              <a
                href="#roadmap"
                className="btn btn-outline-primary btn-lg rounded-pill"
              >
                <i className="bi bi-play-circle me-1"></i> Learn More
              </a>
            </div>

            <div className="hero-stats d-flex flex-wrap gap-3 mt-4">
              {stats.map((s) => (
                <div
                  className="stat-pill"
                  key={s.label}
                >
                  <i className={`bi ${s.icon}`}></i>
                  <span>
                    <strong>{s.value}</strong>&nbsp;{s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6 text-center mt-5 mt-lg-0">
            <img
              src={heroIMG}
              alt="Students learning"
              className="hero-img w-100 rounded-3"
              style={{
                boxShadow: "0 20px 60px rgba(34,150,243,.25)",
                objectFit: "cover",
                maxHeight: "420px",
              }}
            />
          </div>
        </div>

        <div className="feature-strip row g-0 mt-5 rounded-3 overflow-hidden">
          {features.map((f) => (
            <div
              className="col-6 col-md-3 strip-item"
              key={f.title}
            >
              <i className={`bi ${f.icon}`}></i>
              <span>
                <strong>{f.title}</strong>
                <small>{f.text}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
