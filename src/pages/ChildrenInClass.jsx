// src/pages/ChildrenInClass.jsx
import React, { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function ChildrenInClass() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  async function load() {
    setLoading(true);
    setMsg(null);
    try {
      const res = await API.get("/children/class/myclass");
      setRows(res.data.rows || []);
    } catch (err) {
      console.error(err);
      setMsg("ไม่สามารถโหลดข้อมูลเด็กได้");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function gotoEdit(child_id) {
    navigate(`/children/edit/${child_id}`);
  }
  function formatThaiDate(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d)) return "-";

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear() + 543;

  return `${day}/${month}/${year}`;
}

  return (
    <div className="container my-4">
      <h4 className="mb-3">รายการเด็กในห้องของครู</h4>

      {msg && <div className="alert alert-danger">{msg}</div>}

      <div className="card">
        <div className="card-body p-0">
          <table className="table table-bordered table-hover mb-0">
            <thead className="table-light text-center align-middle">
              <tr>
                <th>ลำดับ</th>
                <th>รหัส</th>
                <th>ชื่อ - นามสกุล</th>
                <th>ชื่อเล่น</th>
                <th>วันเกิด</th>
                <th>เชื้อชาติ</th>
                <th>สัญชาติ</th>
                <th>แก้ไข</th>
              </tr>
            </thead>

            <tbody className="align-middle">
              {rows.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-4">
                    ยังไม่มีข้อมูล
                  </td>
                </tr>
              )}

              {rows.map((r, idx) => (
                <tr key={r.child_id}>
                  <td className="text-center">{idx + 1}</td>
                  <td className="text-center">{r.child_code || "-"}</td>

                  {/* ชื่อ-นามสกุล (รวม prefix) */}
                  <td>
                    {(r.prefix || "") +
                      (r.first_name || "") +
                      " " +
                      (r.last_name || "")}
                  </td>

                  <td className="text-center">{r.nickname || "-"}</td>
                  <td className="text-center">{formatThaiDate(r.birth_date)}</td>


                  <td className="text-center">{r.ethnicity || "-"}</td>
                  <td className="text-center">{r.nationality || "-"}</td>

                  <td className="text-center">
                    <button
                      className="btn btn-outline-warning btn-sm"
                      onClick={() => gotoEdit(r.child_id)}
                    >
                      แก้ไข
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
