import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";

/* ===== Public ===== */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Announcements from "./pages/Announcements";

/* ===== Parent ===== */
import Children from "./pages/Children";
import ChildDetail from "./pages/ChildDetail";
import Enrollment from "./pages/Enrollment";
import EnrollmentStatus from "./pages/EnrollmentStatus";
import MyEnrollment from "./pages/MyEnrollment";

/* ===== Teacher ===== */
import ChildrenInClass from "./pages/ChildrenInClass";
import CheckinPage from "./pages/Checkin";
import MeasurementsPage from "./pages/Measurements";
import HealthPage from "./pages/Health";
import BrushingsPage from "./pages/Brushings";
import MilkPage from "./pages/Milk";
import LunchPage from "./pages/Lunch";
import LunchEating from "./pages/LunchEating";

/* ===== Evaluation ===== */
import DevelopmentAssessment from "./pages/evaluation/DevelopmentAssessment";
import AdminDevelopmentList from "./pages/admin/AdminDevelopmentList";
import AdminDevelopmentDetail from "./pages/admin/AdminDevelopmentDetail";


/* ===== Admin ===== */
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminAnnouncements from "./pages/AdminAnnouncements";
import AnnouncementForm from "./pages/AnnouncementForm";
import AnnouncementDetail from "./pages/AnnouncementDetail";
import AdminEnrollments from "./pages/AdminEnrollments";
import AdminEnrollmentDetail from "./pages/AdminEnrollmentDetail";
import AdminEnrollmentEdit from "./pages/AdminEnrollmentEdit";
import ChildrenCount from "./pages/ChildrenCount";
import AdminDailyMenu from "./pages/AdminDailyMenu";
import TeacherDailyMenu from "./pages/teacher/TeacherDailyMenu";


function App() {
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  }

  return (
    <>
      {/* ===== Navbar (ไม่แสดงใน Admin) ===== */}
      {!isAdminPage && <NavBar user={user} onLogout={handleLogout} />}

      <Routes>
        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/announcements" element={<Announcements />} />

        {/* ================= PARENT ================= */}
        <Route
          path="/my-children"
          element={
            <ProtectedRoute role="parent">
              <Children />
            </ProtectedRoute>
          }
        />

        <Route
          path="/children/:id"
          element={
            <ProtectedRoute role="parent">
              <ChildDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/parent/children/:childId/evaluation"
          element={
            <ProtectedRoute role="parent">
              <DevelopmentAssessment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/enroll"
          element={
            <ProtectedRoute role="parent">
              <Enrollment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/enrollment-status"
          element={
            <ProtectedRoute role="parent">
              <EnrollmentStatus />
            </ProtectedRoute>
          }
        />

        <Route
          path="/enrollments/my"
          element={
            <ProtectedRoute role="parent">
              <MyEnrollment />
            </ProtectedRoute>
          }
        />

        {/* ================= TEACHER ================= */}
        <Route
          path="/teacher/children"
          element={
            <ProtectedRoute role="teacher">
              <ChildrenInClass />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/evaluation/:childId"
          element={
            <ProtectedRoute role="teacher">
              <DevelopmentAssessment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/checkin"
          element={
            <ProtectedRoute role="teacher">
              <CheckinPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/measurements"
          element={
            <ProtectedRoute role="teacher">
              <MeasurementsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/health"
          element={
            <ProtectedRoute role="teacher">
              <HealthPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/brushings"
          element={
            <ProtectedRoute role="teacher">
              <BrushingsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/lunch"
          element={
            <ProtectedRoute role="teacher">
              <LunchPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/lunch-eating"
          element={
            <ProtectedRoute role="teacher">
              <LunchEating />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/milk"
          element={
            <ProtectedRoute role="teacher">
              <MilkPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/daily-menu"
          element={
            <ProtectedRoute role="teacher">
              <TeacherDailyMenu />
            </ProtectedRoute>
          }
        />


        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="children-count" element={<ChildrenCount />} />

          <Route path="announcements" element={<AdminAnnouncements />} />
          <Route path="announcements/new" element={<AnnouncementForm />} />
          <Route path="announcements/:id" element={<AnnouncementDetail />} />
          <Route path="announcements/:id/edit" element={<AnnouncementForm />} />

          <Route path="enrollments" element={<AdminEnrollments />} />
          <Route path="enrollments/:id" element={<AdminEnrollmentDetail />} />
          <Route path="enrollments/:id/edit" element={<AdminEnrollmentEdit />} />

          
          <Route path="daily-menu" element={<AdminDailyMenu />} />
          <Route path="development" element={<AdminDevelopmentList />} />
          <Route path="development/:id" element={<AdminDevelopmentDetail />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
