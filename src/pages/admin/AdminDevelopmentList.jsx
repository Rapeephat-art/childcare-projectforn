// src/pages/admin/AdminDevelopmentList.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/api";

export default function AdminDevelopmentList() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await API.get("/admin/development");
    setRows(res.data || []);
  }

  return (
    <div>
      <h3 className="mb-3">ผลการประเมินพัฒนาการเด็ก</h3>

      <table className="table table-bordered align-middle">
        <thead className="table-light text-center">
          <tr>
            <th style={{ width: 120 }}>วันที่ประเมิน</th>
            <th>ชื่อเด็ก</th>
            <th style={{ width: 120 }}>ทำได้ (ข้อ)</th>
            <th style={{ width: 180 }}>ระดับพัฒนาการ</th>
            <th style={{ width: 120 }}></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.assessment_id}>
              <td className="text-center">
                {new Date(r.assessment_date).toLocaleDateString("th-TH")}
              </td>
              <td>
                {r.prefix}{r.first_name} {r.last_name}
              </td>
              <td className="text-center">{r.total_good}</td>
              <td className="text-center">
                <span
                  className={
                    r.result_level === "สมวัย"
                      ? "badge bg-success"
                      : r.result_level === "ควรส่งเสริมเพิ่มเติม"
                      ? "badge bg-warning text-dark"
                      : "badge bg-danger"
                  }
                >
                  {r.result_level}
                </span>
              </td>
              <td className="text-center">
                <Link
                  to={`/admin/development/${r.assessment_id}`}
                  className="btn btn-sm btn-outline-primary"
                >
                  ดูรายละเอียด
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
