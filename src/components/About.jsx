const points = [
  "Project-first curriculum — every course ends with a portfolio-ready project",
  "Flexible learning — study at your own pace anytime, anywhere",
  "Verified certificates — showcase your skills to employers",
  "Modern curriculum — updated regularly with industry tools",
];

export default function About() {
  return (
    <section
      id="about"
      className="about-section"
    >
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="text-primary fw-semibold medium tracking-wider">
              About CamIT Library
            </span>
            <h2 className="section-title mt-2">
              Empowering Students with <br />
              <span className="text-gradient">Practical Tech Skills</span>
            </h2>
            <p className="text-muted">
              CamIT Library bridges the gap between classroom theory and
              real-world software engineering through structured courses,
              hands-on projects, and modern learning tools.
            </p>
            <ul className="check-list mt-4 ps-0">
              {points.map((p) => (
                <li key={p}>
                  <i className="bi bi-check-circle-fill"></i> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80"
              alt="About CamIT Library"
              className="about-img rounded-3"
              style={{
                boxShadow: "0 20px 60px rgba(34,150,243,.22)",
                objectFit: "cover",
                maxHeight: "420px",
                width: "100%",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
