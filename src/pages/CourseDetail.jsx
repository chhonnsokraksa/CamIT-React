import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCurrentUser } from "../services/authService";
import {
  enrollCourse,
  getCourseById,
  getEnrolledIds,
} from "../services/courseService";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = getCourseById(id);
  const currentUser = getCurrentUser();

  const [enrolled, setEnrolled] = useState(() =>
    getEnrolledIds().includes(String(id))
  );
  const [activeLesson, setActiveLesson] = useState(0);

  if (!course) {
    return (
      <section className="py-5 text-center">
        <div className="container py-5">
          <i className="bi bi-journal-x fs-1 text-muted"></i>
          <h3 className="mt-3">Course Not Found</h3>
          <Link to="/allcourses" className="btn btn-primary rounded-pill mt-3">
            Back to All Courses
          </Link>
        </div>
      </section>
    );
  }

  const syllabus = [
    `1. Introduction & Environment Setup for ${course.title}`,
    `2. Core Concepts & Syntax Fundamentals`,
    `3. Hands-on Lab: Building Your First Project`,
    `4. Best Practices & Clean Architecture`,
    `5. Capstone Project & Final Assessment`,
  ];

  function handleEnroll() {
    if (!currentUser) {
      navigate("/sign-in");
      return;
    }
    enrollCourse(course.id);
    setEnrolled(true);
  }

  return (
    <section className="py-5">
      <div className="container">
        <Link
          to="/allcourses"
          className="btn btn-sm btn-outline-secondary rounded-pill mb-4"
        >
          <i className="bi bi-arrow-left me-1"></i> Back to All Courses
        </Link>

        <div className="row g-5">
          {/* Left Column: Course Info & Lessons */}
          <div className="col-lg-8">
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
              <span className={`badge ${course.badgeClass}`}>
                {course.badge}
              </span>
              <span className="badge bg-light text-primary border">
                {course.categoryLabel}
              </span>
              <span className="badge bg-light text-dark border">
                {course.level}
              </span>
              <span className="small text-muted ms-auto">
                <i className="bi bi-star-fill text-warning me-1"></i>
                <strong>{course.rating}</strong> ({course.reviews} reviews)
              </span>
            </div>

            <h1 className="fw-bold mb-3">{course.title}</h1>
            <p className="lead text-muted">{course.desc}</p>

            <div className="d-flex flex-wrap gap-4 py-3 my-4 border-top border-bottom small">
              <span>
                <i className="bi bi-person-workspace text-primary me-1"></i>
                Instructor: <strong>{course.instructor}</strong>
              </span>
              <span>
                <i className="bi bi-book text-primary me-1"></i>
                <strong>{course.lessons}</strong> Lessons
              </span>
              <span>
                <i className="bi bi-clock text-primary me-1"></i>
                Duration: <strong>{course.duration}</strong>
              </span>
            </div>

            {/* Interactive Lesson Viewer */}
            <div className="camit-surface p-4 mb-4 shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">
                  <i className="bi bi-play-circle-fill text-primary me-2"></i>
                  Now Viewing
                </h5>
                <span className="badge bg-primary rounded-pill">
                  Module {activeLesson + 1} of {syllabus.length}
                </span>
              </div>
              <div className="p-4 rounded-3 bg-dark text-white text-center">
                <i className="bi bi-laptop fs-1 text-info"></i>
                <h5 className="mt-2">{syllabus[activeLesson]}</h5>
                <p className="small text-white-50 mb-0">
                  {enrolled
                    ? "Full lesson unlocked! Use Study Tools Pomodoro timer while practicing."
                    : "Preview mode — Click 'Enroll Now' on the right to unlock full course progress."}
                </p>
              </div>
            </div>

            {/* Syllabus List */}
            <h5 className="fw-bold mb-3">Course Curriculum</h5>
            <div className="list-group">
              {syllabus.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveLesson(idx)}
                  className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${
                    activeLesson === idx ? "active" : ""
                  }`}
                >
                  <span>{item}</span>
                  <i
                    className={`bi ${
                      enrolled || idx === 0
                        ? "bi-play-circle-fill"
                        : "bi-lock-fill"
                    }`}
                  ></i>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Course Card & Enroll CTA */}
          <div className="col-lg-4">
            <div className="camit-surface overflow-hidden shadow-lg">
              <img
                src={course.img}
                alt={course.title}
                className="w-100"
                style={{ height: "210px", objectFit: "cover" }}
              />
              <div className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="h4 fw-bold mb-0 text-primary">Free</span>
                  <span className="small text-muted">Full Lifetime Access</span>
                </div>

                {enrolled ? (
                  <div className="d-grid gap-2">
                    <button
                      type="button"
                      className="btn btn-success rounded-pill py-2 fw-semibold"
                      disabled
                    >
                      <i className="bi bi-check-circle-fill me-1"></i> Enrolled
                    </button>
                    <Link
                      to="/my-courses"
                      className="btn btn-outline-primary rounded-pill py-2"
                    >
                      Go to My Courses
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleEnroll}
                    className="btn btn-primary w-100 rounded-pill py-2 fw-semibold"
                  >
                    {currentUser ? "Enroll Now" : "Sign In to Enroll"}{" "}
                    <i className="bi bi-arrow-right ms-1"></i>
                  </button>
                )}

                <ul className="list-unstyled small text-muted mt-4 mb-0">
                  <li className="mb-2">
                    <i className="bi bi-check2-circle text-primary me-2"></i>
                    {course.lessons} structured lessons
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check2-circle text-primary me-2"></i>
                    Hands-on coding exercises
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-check2-circle text-primary me-2"></i>
                    Works with CamIT Study Tools
                  </li>
                  <li>
                    <i className="bi bi-check2-circle text-primary me-2"></i>
                    Certificate of completion
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}