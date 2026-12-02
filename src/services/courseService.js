import { courses as initialCourses } from "../data/courses";

const COURSES_KEY = "camitlibrary_courses";
const ENROLLED_KEY = "camitlibrary_enrolled";

function normalizeCourse(c) {
  const fixedCategory = c.category === "Web esign" ? "Design" : c.category;
  return {
    ...c,
    category: fixedCategory,
    categoryLabel:
      c.categoryLabel ||
      (fixedCategory === "Web Development" ? "Web Dev" : fixedCategory),
    img:
      c.img ||
      c.image ||
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    desc: c.desc || c.description || "",
    badge: c.badge || "New",
    badgeClass: c.badgeClass || "bg-primary",
    rating: Number(c.rating) || 4.8,
    reviews: c.reviews || "400+",
    lessons: Number(c.lessons) || 12,
    duration: c.duration || "12 hr 00 min",
    level: c.level || "Beginner",
    instructor: c.instructor || "CamIT Mentor",
  };
}

export function getAllCourses() {
  try {
    const saved = JSON.parse(localStorage.getItem(COURSES_KEY));
    if (Array.isArray(saved) && saved.length > 0) {
      return saved.map(normalizeCourse);
    }
  } catch {}

  const seeded = initialCourses.map(normalizeCourse);
  localStorage.setItem(COURSES_KEY, JSON.stringify(seeded));
  return seeded;
}

export function getCourseById(id) {
  return getAllCourses().find((c) => String(c.id) === String(id)) || null;
}

export function createCourse(courseData) {
  const all = getAllCourses();
  const newCourse = normalizeCourse({
    ...courseData,
    id: Date.now(),
    categoryLabel:
      courseData.category === "Web Development"
        ? "Web Dev"
        : courseData.category,
  });
  const updated = [newCourse, ...all];
  localStorage.setItem(COURSES_KEY, JSON.stringify(updated));
  return newCourse;
}

export function updateCourse(id, courseData) {
  const all = getAllCourses();
  const updated = all.map((c) =>
    String(c.id) === String(id)
      ? normalizeCourse({
          ...c,
          ...courseData,
          id: c.id,
          categoryLabel:
            courseData.category === "Web Development"
              ? "Web Dev"
              : courseData.category,
        })
      : c
  );
  localStorage.setItem(COURSES_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteCourse(id) {
  const all = getAllCourses();
  const updated = all.filter((c) => String(c.id) !== String(id));
  localStorage.setItem(COURSES_KEY, JSON.stringify(updated));
  return updated;
}

export function resetDefaultCourses() {
  const seeded = initialCourses.map(normalizeCourse);
  localStorage.setItem(COURSES_KEY, JSON.stringify(seeded));
  return seeded;
}

export function getEnrolledIds() {
  try {
    return JSON.parse(localStorage.getItem(ENROLLED_KEY) || "[]").map(String);
  } catch {
    return [];
  }
}

export function enrollCourse(id) {
  const ids = getEnrolledIds();
  const strId = String(id);
  if (!ids.includes(strId)) {
    localStorage.setItem(ENROLLED_KEY, JSON.stringify([...ids, strId]));
  }
}