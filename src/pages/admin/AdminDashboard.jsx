// src/pages/admin/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import API from "../../api/api";
import DevelopmentBarChart from "../../components/charts/DevelopmentBarChart";
import ChildrenCountChart from "../../components/charts/ChildrenCountChart"; 

export default function AdminDashboard() {
  const [rooms, setRooms] = useState([]);
  const [childrenCount, setChildrenCount] = useState(null);

useEffect(() => {
  API.get("/admin/dashboard/development-summary")
    .then((res) => {
      console.log("DEV SUMMARY =", res.data);   // 👈 ดูอันนี้
      setRooms(res.data);
    })
    .catch((err) => console.error(err));

  API.get("/admin/dashboard/children-count")
    .then((res) => {
      console.log("CHILDREN COUNT =", res.data); // 👈 ดูอันนี้
      setChildrenCount(res.data);
    })
    .catch((err) => console.error("CHILDREN COUNT ERROR =", err));
}, []);


  return (
    <div>
      <h2 className="mb-4 fw-bold text-success">
        ผู้ดูแลระบบ
      </h2>

      <div className="row g-4">
        {/* ===== กราฟพัฒนาการเด็ก ===== */}
        <div className="col-12 col-md-6">
            {rooms.length > 0 ? (
              <DevelopmentBarChart data={rooms} />
            ) : (
              <div className="text-muted">ไม่มีข้อมูล</div>
            )}
        </div>
        {/* ===== กราฟจำนวนเด็ก ===== */}
        <div className="col-12 col-md-6">
          <ChildrenCountChart data={childrenCount} />
        </div>

      </div>
    </div>
  );
}
