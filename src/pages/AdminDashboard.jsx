import { useState } from "react";
import { Link } from "react-router-dom";
import {
  createCourse,
  deleteCourse,
  getAllCourses,
  resetDefaultCourses,
  updateCourse,
} from "../services/courseService";

const EMPTY_FORM = {
  title: "",
  category: "Web Development",
  level: "Beginner",
  instructor: "",
  img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
  badge: "New",
  badgeClass: "bg-primary",
  lessons: 12,
  duration: "15 hr 00 min",
  rating: 4.8,
  reviews: "100+",
  desc: "",
};

export default function AdminDashboard() {
  const [courses, setCourses] = useState(() => getAllCourses());
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [alertMsg, setAlertMsg] = useState("");

  function showNotice(msg) {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(""), 3000);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      badgeClass:
        name === "badge"
          ? value === "Best Seller"
            ? "bg-accent-pink"
            : "bg-primary"
          : prev.badgeClass,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      const updated = updateCourse(editingId, form);
      setCourses(updated);
      setEditingId(null);
      showNotice("Course updated successfully!");
    } else {
      createCourse(form);
      setCourses(getAllCourses());
      showNotice("New course created!");
    }
    setForm(EMPTY_FORM);
  }

  function handleEdit(course) {
    setEditingId(course.id);
    setForm({
      title: course.title,
      category: course.category,
      level: course.level,
      instructor: course.instructor,
      img: course.img,
      badge: course.badge,
      badgeClass: course.badgeClass,
      lessons: course.lessons,
      duration: course.duration,
      rating: course.rating,
      reviews: course.reviews,
      desc: course.desc,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"?`)) return;
    const updated = deleteCourse(id);
    setCourses(updated);
    if (editingId === id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
    showNotice("Course deleted.");
  }

  function handleReset() {
    if (!window.confirm("Restore default 8 courses?")) return;
    setCourses(resetDefaultCourses());
    setEditingId(null);
    setForm(EMPTY_FORM);
    showNotice("Default courses restored.");
  }

  return (
    <section className="py-5">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h1 className="section-title mb-1">
              Admin <span className="text-gradient">Course Manager</span>
            </h1>
            <p className="text-muted small mb-0">
              Create, update, or delete courses on CamIT Library (
              {courses.length} total courses)
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-sm btn-outline-secondary rounded-pill"
          >
            <i className="bi bi-arrow-counterclockwise me-1"></i> Reset
            Defaults
          </button>
        </div>

        {alertMsg && (
          <div className="alert alert-success py-2 small" role="alert">
            <i className="bi bi-check-circle-fill me-1"></i> {alertMsg}
          </div>
        )}

        <div className="row g-4">
          {/* Create / Update Form */}
          <div className="col-lg-5">
            <div className="camit-surface p-4 shadow-sm">
              <h5 className="fw-bold mb-3">
                <i
                  className={`bi ${
                    editingId ? "bi-pencil-square" : "bi-plus-circle-fill"
                  } text-primary me-2`}
                ></i>
                {editingId ? "Update Course" : "Create New Course"}
              </h5>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">
                    Course Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    placeholder="e.g., React.js Full Stack"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-semibold">
                      Category
                    </label>
                    <select
                      name="category"
                      className="form-select"
                      value={form.category}
                      onChange={handleChange}
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="Design">Design</option>
                      <option value="Programming">Programming</option>
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Level</label>
                    <select
                      name="level"
                      className="form-select"
                      value={form.level}
                      onChange={handleChange}
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-semibold">
                      Instructor
                    </label>
                    <input
                      type="text"
                      name="instructor"
                      className="form-control"
                      placeholder="Mentor name"
                      value={form.instructor}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold">Badge</label>
                    <select
                      name="badge"
                      className="form-select"
                      value={form.badge}
                      onChange={handleChange}
                    >
                      <option value="New">New</option>
                      <option value="Popular">Popular</option>
                      <option value="Best Seller">Best Seller</option>
                    </select>
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label small fw-semibold">
                      Lessons Count
                    </label>
                    <input
                      type="number"
                      name="lessons"
                      min="1"
                      className="form-control"
                      value={form.lessons}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-semibold">
                      Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      className="form-control"
                      placeholder="18 hr 30 min"
                      value={form.duration}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">
                    Thumbnail Image URL
                  </label>
                  <input
                    type="url"
                    name="img"
                    className="form-control"
                    value={form.img}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold">
                    Description
                  </label>
                  <textarea
                    name="desc"
                    rows="3"
                    className="form-control"
                    placeholder="What will students learn in this course?"
                    value={form.desc}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary rounded-pill flex-fill fw-semibold"
                  >
                    {editingId ? "Save Changes" : "Add Course"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-pill"
                      onClick={() => {
                        setEditingId(null);
                        setForm(EMPTY_FORM);
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Course Management Table */}
          <div className="col-lg-7">
            <div className="camit-surface p-4 shadow-sm">
              <h5 className="fw-bold mb-3">All Courses ({courses.length})</h5>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead>
                    <tr className="small text-muted">
                      <th>Course</th>
                      <th>Category</th>
                      <th>Lessons</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={c.img}
                              alt={c.title}
                              style={{
                                width: "46px",
                                height: "34px",
                                objectFit: "cover",
                                borderRadius: "6px",
                              }}
                            />
                            <div>
                              <Link
                                to={`/courses/${c.id}`}
                                className="fw-semibold text-decoration-none d-block"
                              >
                                {c.title}
                              </Link>
                              <small className="text-muted">
                                {c.instructor} · {c.level}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-light text-primary border">
                            {c.categoryLabel}
                          </span>
                        </td>
                        <td className="small">{c.lessons}</td>
                        <td className="text-end">
                          <div className="btn-group btn-group-sm">
                            <button
                              type="button"
                              className="btn btn-outline-primary"
                              title="Edit"
                              onClick={() => handleEdit(c)}
                            >
                              <i className="bi bi-pencil-fill"></i>
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-danger"
                              title="Delete"
                              onClick={() => handleDelete(c.id, c.title)}
                            >
                              <i className="bi bi-trash-fill"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}