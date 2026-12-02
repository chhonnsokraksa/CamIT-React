import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="col-sm-6 col-lg-3 course-card-wrapper">
      <Link
        to={`/courses/${course.id}`}
        className="text-decoration-none text-reset d-block h-100"
      >
        <div className="course-card h-100">
          <div className="course-thumb position-relative overflow-hidden">
            <img src={course.img} alt={course.title} className="w-100" />

            <span className={`badge-course ${course.badgeClass}`}>
              {course.badge}
            </span>

            <span className="badge-rating">
              <i className="bi bi-star-fill text-warning"></i> {course.rating}{" "}
              <span className="text-muted">({course.reviews})</span>
            </span>
          </div>

          <div className="course-body">
            <div className="d-flex justify-content-between mb-1">
              <span className="course-category">{course.categoryLabel}</span>
              <span className="course-level">{course.level}</span>
            </div>

            <h5 className="course-title">{course.title}</h5>
            <p className="course-desc">{course.desc}</p>

            <div className="course-meta">
              <span>
                <i className="bi bi-book"></i> {course.lessons} Lessons
              </span>
              <span>
                <i className="bi bi-clock"></i> {course.duration}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}