const socials = ["bi-telegram"];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section
      id="contact"
      className="contact-section"
    >
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-5">
            <div className="contact-info-card">
              <h4>Start Learning Today</h4>
              <p className="mt-2 opacity-90">
                Join hundred of students who are already building their futures
                with CamIT Library.
              </p>
              <div className="info-item mt-4">
                <i className="bi bi-geo-alt-fill"></i>
                <span>Phnom Penh, Cambodia</span>
              </div>
              <div className="info-item">
                <i className="bi bi-envelope-fill"></i>
                <span>support@camit library.edu.kh</span>
              </div>
              <div className="info-item">
                <i className="bi bi-telephone-fill"></i>
                <span>+855 99 999 999</span>
              </div>
              <div className="mt-4 d-flex gap-3">
                {socials.map((s) => (
                  <a
                    href="https://t.me/+tfFQ9BZicVwwOWE1"
                    className="contact-social"
                    key={s}
                  >
                    <i className={`bi ${s}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <h2 className="section-title">
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-muted mb-4">
              Have questions about courses, pricing, or certificates? We'd love
              to hear from you.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-sm-6">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your full name"
                  />
                </div>
                <div className="col-sm-6">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="How can we help?"
                  />
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Write your message here..."
                  ></textarea>
                </div>
                <div className="col-12">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 rounded-3"
                  >
                    Send Message <i className="bi bi-send-fill ms-1"></i>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
