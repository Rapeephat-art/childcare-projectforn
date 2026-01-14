import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

export default function Children() {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChildren();
  }, []);

  async function loadChildren() {
    try {
      const res = await API.get("/children/my");
      console.log(res.data);
      setChildren(res.data || []);
    } catch (err) {
      console.error(err);
      alert("ไม่สามารถโหลดข้อมูลบุตรหลานได้");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h3 className="mb-4">ข้อมูลบุตรหลาน</h3>

      {children.length === 0 ? (
        <div className="alert alert-warning">
          ยังไม่มีข้อมูลบุตรหลาน
        </div>
      ) : (
        <div className="row">
          {children.map((c, idx) => (
            <div className="col-md-6 col-lg-4 mb-3" key={idx}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">

                  <h5 className="card-title mb-3">
                    {c.prefix}{c.first_name} {c.last_name}
                  </h5>

                  <p className="mb-1">
                    <strong>ชื่อเล่น:</strong> {c.nickname || "-"}
                  </p>

                  <p className="mb-1">
                    <strong>วันเกิด:</strong>{" "}
                    {c.birth_date
                      ? new Date(c.birth_date).toLocaleDateString("th-TH")
                      : "-"}
                  </p>

                  <p className="mb-1">
                    <strong>เลขบัตรประชาชน:</strong>{" "}
                    {c.citizen_id || "-"}
                  </p>

                  <p className="mb-1">
                    <strong>เชื้อชาติ:</strong> {c.ethnicity || "-"}
                  </p>

                  <p className="mb-1">
                    <strong>สัญชาติ:</strong> {c.nationality || "-"}
                  </p>

                  <p className="mb-3">
                    <strong>ศาสนา:</strong> {c.religion || "-"}
                  </p>

                  {/* ✅ ปุ่มประเมินพัฒนาการ */}
                  <Link
                    to={`/parent/children/${c.child_id}/evaluation`}
                    className="btn btn-success btn-sm w-100"
                  >
                    ประเมินพัฒนาการ
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
