// src/pages/AdminEnrollments.jsx
import React, { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function AdminEnrollments() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    setMsg(null);
    try {
      const res = await API.get("/enrollments");
      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setMsg({
        type: "danger",
        text: err?.response?.data?.error || "โหลดข้อมูลไม่สำเร็จ"
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>จัดการการสมัครเรียน (Admin)</h3>
        <button
          className="btn btn-outline-secondary"
          onClick={load}
          disabled={loading}
        >
          {loading ? "กำลังโหลด..." : "รีเฟรช"}
        </button>
      </div>

      {msg && (
        <div className={`alert alert-${msg.type || "info"}`}>
          {msg.text}
        </div>
      )}

      <div className="table-responsive">
        <table className="table table-striped table-sm">
          <thead>
            <tr>
              <th>ลำดับ</th>
              <th>ชื่อเด็ก</th>
              <th>ชั้นที่สมัคร</th>
              <th>เบอร์ติดต่อ</th>
              <th>วันที่สมัคร (พ.ศ.)</th>
              <th>สถานะ</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && !loading && (
              <tr>
                <td colSpan={7} className="text-center">
                  ไม่มีข้อมูลการสมัคร
                </td>
              </tr>
            )}

            {rows.map((r, idx) => {
              const data =
                typeof r.extra_json === "string"
                  ? JSON.parse(r.extra_json)
                  : r.extra_json || {};

              return (
                <tr key={r.enrollment_id}>
                  <td>{idx + 1}</td>

                  <td>
                    {data.student_prefix}
                    {data.student_firstname} {data.student_lastname}
                  </td>

                  <td>{data.apply_level || "-"}</td>

                  <td>
                    {data.mother_phone ||
                      data.father_phone ||
                      data.sender_phone ||
                      "-"}
                  </td>

                  {/* ✅ แสดงวันที่สมัครเป็น พ.ศ. */}
                  <td>
                    {r.created_at
                      ? new Date(r.created_at).toLocaleDateString("th-TH")
                      : "-"}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        r.status === "pending"
                          ? "bg-warning"
                          : r.status === "approved"
                          ? "bg-success"
                          : r.status === "rejected"
                          ? "bg-danger"
                          : "bg-secondary"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>

                  <td className="d-flex gap-1">
                      <button
                         className="btn btn-sm btn-outline-primary"
                          onClick={() =>
                          navigate(`/admin/enrollments/${r.enrollment_id}`)
                      }
                    >
                     ดู
                  </button>

                  {r.status === "pending" && (
                  <button
                     className="btn btn-sm btn-outline-warning"
                    onClick={() =>
                      navigate(`/admin/enrollments/${r.enrollment_id}/edit`)
                  }
                    >
                  แก้ไข
                  </button>
                  )}
                </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
