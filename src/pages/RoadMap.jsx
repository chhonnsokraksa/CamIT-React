import { useState } from "react";
import { Link } from "react-router-dom";
import { getAllCourses, getEnrolledIds } from "../services/courseService";

const TRACKS = [
  {
    id: "frontend",
    title: "Frontend Web Developer",
    icon: "bi-code-slash",
    badge: "Most Popular",
    summary:
      "Go from HTML & modern CSS layouts to interactive JavaScript interfaces and responsive production websites.",
    duration: "8–12 Weeks",
    steps: [
      {
        step: 1,
        phase: "Foundation",
        title: "Semantic HTML5 & Web Structure",
        skills: ["HTML5 Tags", "Forms & Accessibility", "SEO Basics"],
        desc: "Build clean, accessible page structures and understand how browsers render web documents.",
        categoryMatch: "Web Development",
      },
      {
        step: 2,
        phase: "Styling & Responsive UI",
        title: "Modern CSS, Flexbox, Grid & Tailwind",
        skills: ["Flexbox & Grid", "Responsive Breakpoints", "Tailwind CSS"],
        desc: "Design mobile-first layouts, dark mode themes, and reusable utility-first component styles.",
        categoryMatch: "Web Development",
        titleKeyword: "css",
      },
      {
        step: 3,
        phase: "Visual Polish",
        title: "UI/UX Principles for Developers",
        skills: ["Typography", "Color Contrast", "Wireframing"],
        desc: "Learn spacing, visual hierarchy, and user-centered design so your web apps feel intuitive.",
        categoryMatch: "Design",
      },
      {
        step: 4,
        phase: "Capstone Project",
        title: "Build & Deploy a Complete Portfolio Web App",
        skills: ["Git & GitHub", "API Integration", "Deployment"],
        desc: "Combine layout, interactivity, and responsive testing into a live project for your portfolio.",
        categoryMatch: "Web Development",
      },
    ],
  },
  {
    id: "design",
    title: "UI/UX & Product Designer",
    icon: "bi-palette",
    badge: "Creative Track",
    summary:
      "Master user research, wireframing, design systems, and developer handoff from blank canvas to prototype.",
    duration: "6–10 Weeks",
    steps: [
      {
        step: 1,
        phase: "Core Principles",
        title: "UX Research & User Flows",
        skills: ["User Personas", "Information Architecture", "User Journeys"],
        desc: "Understand user problems first and map clear navigation paths before drawing screens.",
        categoryMatch: "Design",
      },
      {
        step: 2,
        phase: "Interface Craft",
        title: "UI Design Systems & Prototyping",
        skills: ["Auto Layout", "Component Libraries", "Interactive Prototypes"],
        desc: "Create scalable buttons, cards, typography scales, and clickable mobile/desktop prototypes.",
        categoryMatch: "Design",
      },
      {
        step: 3,
        phase: "Design-to-Code",
        title: "HTML & Modern CSS Handoff",
        skills: ["CSS Box Model", "Responsive Grids", "Design Tokens"],
        desc: "Understand how developers turn designs into real code so your layouts translate accurately.",
        categoryMatch: "Web Development",
      },
    ],
  },
  {
    id: "programming",
    title: "Software Programmer",
    icon: "bi-cpu",
    badge: "Core CS Track",
    summary:
      "Build strong problem-solving foundations with Python, C++, and object-oriented C#/.NET development.",
    duration: "10–14 Weeks",
    steps: [
      {
        step: 1,
        phase: "Programming Logic",
        title: "Python Programming Fundamentals",
        skills: ["Variables & Loops", "Functions", "Data Structures"],
        desc: "Start with clean syntax, algorithmic thinking, and practical automation scripts.",
        categoryMatch: "Programming",
        titleKeyword: "python",
      },
      {
        step: 2,
        phase: "Systems & Memory",
        title: "C++ Algorithms & Memory Management",
        skills: ["Pointers & References", "STL", "Time Complexity"],
        desc: "Deepen your computer science fundamentals with high-performance C++ problem solving.",
        categoryMatch: "Programming",
        titleKeyword: "c++",
      },
      {
        step: 3,
        phase: "Enterprise OOP",
        title: "C# for .NET Backend Development",
        skills: ["OOP Architecture", "LINQ", "REST APIs"],
        desc: "Apply object-oriented design patterns to build structured backend services and applications.",
        categoryMatch: "Programming",
        titleKeyword: "c#",
      },
    ],
  },
];

export default function RoadMap() {
  const [activeTrackId, setActiveTrackId] = useState("frontend");
  const allCourses = getAllCourses();
  const enrolledIds = getEnrolledIds();

  const track = TRACKS.find((t) => t.id === activeTrackId) || TRACKS[0];

  function findMatchingCourse(step) {
    if (step.titleKeyword) {
      const byKeyword = allCourses.find((c) =>
        c.title.toLowerCase().includes(step.titleKeyword)
      );
      if (byKeyword) return byKeyword;
    }
    return (
      allCourses.find((c) => c.category === step.categoryMatch) ||
      allCourses[0] ||
      null
    );
  }

  const resolvedSteps = track.steps.map((s) => {
    const course = findMatchingCourse(s);
    const isCompleted = course ? enrolledIds.includes(String(course.id)) : false;
    return { ...s, course, isCompleted };
  });

  const completedCount = resolvedSteps.filter((s) => s.isCompleted).length;
  const progressPercent = Math.round(
    (completedCount / resolvedSteps.length) * 100
  );

  return (
    <div id="roadmap">
      {/* Header Banner */}
      <div className="explore-header text-center">
        <div className="container">
          <span className="badge badge-hero mb-2">
            <i className="bi bi-signpost-split me-1"></i> Guided Learning Paths
          </span>
          <h1 className="section-title display-6">
            Tech Career <span className="text-gradient">Road Map</span>
          </h1>
          <p className="section-subtitle mb-4">
            Follow a step-by-step curriculum curated by CamIT mentors. Enroll
            in each stage to track your milestone progress automatically.
          </p>

          {/* Track Selector Pills */}
          <div className="d-flex flex-wrap justify-content-center gap-2">
            {TRACKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`btn btn-filter d-inline-flex align-items-center gap-2${
                  activeTrackId === item.id ? " active" : ""
                }`}
                onClick={() => setActiveTrackId(item.id)}
              >
                <i className={`bi ${item.icon}`}></i>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Track Overview & Step Timeline */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-9">
              {/* Track Summary & Progress Card */}
              <div className="camit-surface p-4 mb-4 shadow-sm">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3">
                  <div>
                    <span className="badge bg-primary rounded-pill mb-2">
                      {track.badge}
                    </span>
                    <h3 className="fw-bold mb-1">{track.title}</h3>
                    <p className="text-muted small mb-0">{track.summary}</p>
                  </div>
                  <div className="text-sm-end">
                    <div className="small text-muted">Estimated Pace</div>
                    <div className="fw-bold text-primary">{track.duration}</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="d-flex justify-content-between align-items-center small mb-1">
                  <span className="text-muted">
                    Track Progress ({completedCount} of {resolvedSteps.length}{" "}
                    courses enrolled)
                  </span>
                  <span className="fw-bold text-primary">
                    {progressPercent}%
                  </span>
                </div>
                <div
                  className="progress"
                  style={{ height: "8px", borderRadius: "99px" }}
                >
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${progressPercent}%` }}
                    aria-valuenow={progressPercent}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                </div>
              </div>

              {/* Step-by-Step Timeline */}
              <div className="roadmap-timeline">
                {resolvedSteps.map((item) => (
                  <div
                    key={item.step}
                    className={`roadmap-step${
                      item.isCompleted ? " completed" : ""
                    }`}
                  >
                    <div className="roadmap-node">
                      {item.isCompleted ? (
                        <i className="bi bi-check-lg"></i>
                      ) : (
                        item.step
                      )}
                    </div>

                    <div className="camit-surface roadmap-step-card p-3 p-sm-4">
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                        <span className="course-category">
                          Step {item.step} • {item.phase}
                        </span>
                        {item.isCompleted && (
                          <span className="badge bg-success-subtle text-success rounded-pill">
                            <i className="bi bi-check-circle-fill me-1"></i>
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h5 className="fw-bold mb-2">{item.title}</h5>
                      <p className="text-muted small mb-3">{item.desc}</p>

                      {/* Skill Tags */}
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="badge rounded-pill fw-normal px-3 py-1"
                            style={{
                              backgroundColor: "rgba(34, 150, 243, 0.12)",
                              color: "var(--primary)",
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Linked CamIT Course */}
                      {item.course && (
                        <div className="pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-2">
                          <div className="small">
                            <span className="text-muted">Recommended: </span>
                            <strong>{item.course.title}</strong>
                          </div>
                          <Link
                            to={`/courses/${item.course.id}`}
                            className="btn btn-sm btn-primary rounded-pill px-3"
                          >
                            {item.isCompleted ? "Continue" : "Start Course"}{" "}
                            <i className="bi bi-arrow-right ms-1"></i>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}