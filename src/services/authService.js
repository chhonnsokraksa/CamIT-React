const USERS_KEY = "camitlibrary_users";
const SESSION_KEY = "camitlibrary_session";

const DEFAULT_USERS = [
  {
    id: 1,
    fullName: "Admin CamIT",
    email: "admin@camit.edu.kh",
    password: "admin123",
    role: "admin",
  },
  {
    id: 2,
    fullName: "Sokha Student",
    email: "student@camit.edu.kh",
    password: "student123",
    role: "student",
  },
];

function getUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem(USERS_KEY));
    if (Array.isArray(saved) && saved.length > 0) return saved;
  } catch {}
  localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
  return DEFAULT_USERS;
}

export function registerUser({ fullName, email, password }) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error("An account with this email already exists.");
  }

  const newUser = {
    id: Date.now(),
    fullName: fullName.trim(),
    email: normalizedEmail,
    password,
    role: "student",
  };

  localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
  const { password: _, ...sessionUser } = newUser;
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return sessionUser;
}

export function loginUser({ email, password }) {
  const users = getUsers();
  const found = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password
  );

  if (!found) {
    throw new Error("Invalid email or password.");
  }

  const { password: _, ...sessionUser } = found;
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return sessionUser;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}