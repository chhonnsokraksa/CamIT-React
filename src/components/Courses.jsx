import { useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "./CourseCard";
import { categories } from "../data/courses";
import { getAllCourses } from "../services/courseService";

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const allCourses = getAllCourses();

  const search = query.trim().toLowerCase();

  const visibleCourses = allCourses.filter(function (course) {
    const matchesCategory =
      activeCategory === "All" || course.category === activeCategory;

    const matchesSearch =
      search === "" ||
      course.title.toLowerCase().includes(search) ||
      course.instructor.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  function resetFilters() {
    setQuery("");
    setActiveCategory("All");
  }

  return (
    <section id="courses">
      <div className="container">
        <div className="text-center mb-2">
          <h2 className="section-title">
            Popular <span className="text-gradient">Courses</span>
          </h2>
          <p className="section-subtitle">
            Learn in-demand skills with step-by-step lessons and real-world
            projects taught by industry mentors.
          </p>
        </div>

        <div
          className="d-flex flex-wrap justify-content-center gap-2 mb-4"
          id="categoryFilters"
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`btn btn-filter${
                activeCategory === category ? " active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="col-lg-5 mx-auto mb-5">
          <div className="input-group search-group">
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search text-muted"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Search courses, topics, or instructors..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="row g-4" id="coursesGrid">
          {visibleCourses.slice(0, 8).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {visibleCourses.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-journal-x fs-1 text-muted"></i>
            <h5 className="mt-3">No matching courses found</h5>
            <p className="text-muted small">
              Try adjusting your search or clearing the active filter.
            </p>
            <button
              className="btn btn-primary rounded-pill mt-2"
              onClick={resetFilters}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="text-center mt-5">
            <Link
              to="/allcourses"
              className="btn btn-outline-primary rounded-pill px-4"
            >
              View All Courses ({allCourses.length}){" "}
              <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}