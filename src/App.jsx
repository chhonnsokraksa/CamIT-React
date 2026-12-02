import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ScrollToHash from "./components/ScrollToHash";
import { getCurrentUser } from "./services/authService";

import Home from "./pages/Home";
import AllCourses from "./pages/AllCourses";
import CourseDetail from "./pages/CourseDetail";
import MyCourses from "./pages/MyCourses";
import StudyTools from "./pages/StudyTools";
import RoadMap from "./pages/RoadMap";
import BlogDetail from "./pages/BlogDetail";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./pages/AdminDashboard";

function AdminGuard({ children }) {
  const user = getCurrentUser();
  if (!user || user.role !== "admin") {
    return <Navigate to="/sign-in" replace />;
  }
  return children;
}

export default function App() {
  const { pathname } = useLocation();
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";

  return (
    <>
      <ScrollToHash />
      {!isAuthPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/allcourses" element={<AllCourses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/study" element={<StudyTools />} />
        <Route path="/roadmap" element={<RoadMap />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route
          path="/admin"
          element={
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          }
        />
      </Routes>

      {!isAuthPage && <Footer />}
      {!isAuthPage && <BackToTop />}
    </>
  );
}