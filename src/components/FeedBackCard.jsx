export default function FeedBackCard({ item }) {
  return (
    <div className="col-sm-6 col-lg-3">
      <div className={`FeedBack-card accent-${item.accent}`}>
        <div className="d-flex align-items-center gap-3 mb-3">
          <div className={`avatar-circle avatar-${item.accent}`}>
            {item.initials}
          </div>
          <div>
            <div className="fw-semibold small">{item.name}</div>
            <div
              className="text-muted"
              style={{ fontSize: ".75rem" }}
            >
              {item.role}
            </div>
          </div>
          <div className="ms-auto fw-semibold small d-flex align-items-center gap-1">
            5.0 <i className="bi bi-star-fill text-warning"></i>
          </div>
        </div>
        <p className="FeedBack-quote">{item.quote}</p>
      </div>
    </div>
  );
}
