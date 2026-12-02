import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import { getAllCourses, getEnrolledIds } from "../services/courseService";

export default function MyCourses() {
  const enrolledIds = getEnrolledIds();
  const enrolledCourses = getAllCourses().filter((c) =>
    enrolledIds.includes(String(c.id))
  );

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="section-title">
            My <span className="text-gradient">Courses</span>
          </h1>
          <p className="section-subtitle">
            Continue learning the courses you have enrolled in.
          </p>
        </div>

        {enrolledCourses.length === 0 ? (
          <div className="camit-surface p-5 text-center col-md-6 mx-auto shadow-sm">
            <i className="bi bi-journal-bookmark fs-1 text-primary"></i>
            <h4 className="fw-bold mt-3">No Enrolled Courses Yet</h4>
            <p className="text-muted small">
              Explore our catalog and click &ldquo;Enroll Now&rdquo; on any
              course to save it here.
            </p>
            <Link
              to="/allcourses"
              className="btn btn-primary rounded-pill px-4 mt-2"
            >
              Browse All Courses <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}