import { useState } from "react";
import CourseCard from "../components/CourseCard";
import { categories } from "../data/courses";
import { getAllCourses } from "../services/courseService";

const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced"];

export default function AllCourses() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All Levels");
  const [query, setQuery] = useState("");
  const allCourses = getAllCourses();

  const search = query.trim().toLowerCase();

  const visibleCourses = allCourses.filter((course) => {
    const matchesCategory =
      activeCategory === "All" || course.category === activeCategory;
    const matchesLevel =
      activeLevel === "All Levels" || course.level === activeLevel;
    const matchesSearch =
      search === "" ||
      course.title.toLowerCase().includes(search) ||
      course.instructor.toLowerCase().includes(search) ||
      course.category.toLowerCase().includes(search);

    return matchesCategory && matchesLevel && matchesSearch;
  });

  function resetFilters() {
    setQuery("");
    setActiveCategory("All");
    setActiveLevel("All Levels");
  }

  return (
    <div id="allcourses">
      {/* Top Gradient Header with Search Bar */}
      <div className="explore-header text-center">
        <div className="container">
          <h1 className="section-title display-6">
            Explore Our <span className="text-gradient">Courses</span>
          </h1>
          <p className="section-subtitle mb-4">
            Learn in-demand skills with step-by-step lessons and real-world
            projects taught by industry mentors.
          </p>

          <div className="col-md-8 col-lg-6 mx-auto">
            <div className="camit-surface d-flex align-items-center rounded-pill px-3 py-1 shadow-sm">
              <i className="bi bi-search text-muted me-2"></i>
              <input
                type="text"
                className="form-control border-0 shadow-none bg-transparent"
                placeholder="Search courses, categories, or instructors..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="btn btn-sm btn-link text-muted text-decoration-none p-1"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar & Course Grid */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
            {/* Category Filter Pills */}
            <div className="d-flex flex-wrap gap-2">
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

            {/* Level Filter Dropdown */}
            <div className="d-flex align-items-center gap-2 ms-auto ms-md-0">
              <i className="bi bi-sliders text-muted"></i>
              <select
                className="form-select level-select w-auto"
                aria-label="Filter by level"
                value={activeLevel}
                onChange={(e) => setActiveLevel(e.target.value)}
              >
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="small text-muted mb-4">
            Showing <strong>{visibleCourses.length}</strong>{" "}
            {visibleCourses.length === 1 ? "course" : "courses"}
          </p>

          <div className="row g-4">
            {visibleCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {visibleCourses.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-journal-x fs-1 text-muted"></i>
              <h5 className="mt-3">No matching courses found</h5>
              <p className="text-muted small">
                Try adjusting your search keyword, category, or level filter.
              </p>
              <button
                className="btn btn-primary rounded-pill mt-2 px-4"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}