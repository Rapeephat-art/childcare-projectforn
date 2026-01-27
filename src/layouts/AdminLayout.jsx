import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import AdminTopBar from "../pages/admin/AdminTopBar";

export default function AdminLayout() {
  const user = JSON.parse(localStorage.getItem("user"));

  function handleLogout() {
    localStorage.clear();
    window.location.href = "/login";
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* ===== Top bar ===== */}
      <AdminTopBar user={user} onLogout={handleLogout} />

      <div className="container-fluid">
        <div className="row">
          {/* ===== Sidebar ===== */}
          <aside
            className="col-md-2 p-3 border-end"
            style={{
              background: "#f8fafc",
              minHeight: "calc(100vh - 64px)",
            }}
          >
            <div className="list-group list-group-flush">

              <NavLink
                to="/admin"
                end
                className={({ isActive }) =>
                  "list-group-item list-group-item-action" +
                  (isActive ? " active" : "")
                }
              >
                แดชบอร์ด
              </NavLink>

              <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                  "list-group-item" + (isActive ? " active" : "")
                }
              >
                จัดการผู้ใช้
              </NavLink>

              <NavLink
                to="/admin/announcements"
                className={({ isActive }) =>
                  "list-group-item" + (isActive ? " active" : "")
                }
              >
                ประกาศ
              </NavLink>

              <NavLink
                to="/admin/enrollments"
                className={({ isActive }) =>
                  "list-group-item" + (isActive ? " active" : "")
                }
              >
                สมัครเรียน
              </NavLink>

              {/* ✅ ตรงกับ App.jsx */}
              <NavLink
                to="/admin/daily-menu"
                className={({ isActive }) =>
                  "list-group-item" + (isActive ? " active" : "")
                }
              >
                เมนูอาหาร
              </NavLink>

              <NavLink
                to="/admin/development"
                className={({ isActive }) =>
                  "list-group-item" + (isActive ? " active" : "")
                }
              >
                พัฒนาการเด็ก
              </NavLink>

            </div>
          </aside>

          {/* ===== Content ===== */}
          <main className="col-md-10 p-4">
            <div className="bg-white rounded shadow-sm p-4">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
