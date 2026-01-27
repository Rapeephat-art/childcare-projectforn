import React, { useState, useEffect } from "react";
import API from "../api/api";

/* ===== helpers ===== */
function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function formatThaiDate(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear() + 543}`;
}

/* ===== component ===== */
export default function AdminDailyMenu() {
  const [form, setForm] = useState({
    menu_date: todayISO(),
    main_menu: "",
    stir_menu: "",
    soup_menu: "",
    fried_menu: "",
    dessert_menu: "",
    note: ""
  });

  const [menus, setMenus] = useState([]);
  const [editingId, setEditingId] = useState(null);

  async function loadMenus() {
    const res = await API.get("/daily-menu");
    setMenus(res.data || []);
  }

  useEffect(() => {
    loadMenus();
  }, []);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    await API.post("/daily-menu", form);

    setEditingId(null);
    setForm({
      menu_date: todayISO(),
      main_menu: "",
      stir_menu: "",
      soup_menu: "",
      fried_menu: "",
      dessert_menu: "",
      note: ""
    });

    loadMenus();
  }

  function handleEdit(m) {
    setEditingId(m.daily_menu_id);
    setForm({
      menu_date: m.menu_date?.split("T")[0],
      main_menu: m.main_menu || "",
      stir_menu: m.stir_menu || "",
      soup_menu: m.soup_menu || "",
      fried_menu: m.fried_menu || "",
      dessert_menu: m.dessert_menu || "",
      note: m.note || ""
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("ยืนยันการลบเมนู?")) return;
    await API.delete(`/daily-menu/${id}`);
    loadMenus();
  }

  return (
    <div>
      <h4 className="fw-bold mb-4">จัดการเมนูอาหารกลางวัน (Admin)</h4>

      {/* ===== form ===== */}
      <form onSubmit={onSubmit} className="card p-4 mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <label className="form-label">วันที่</label>
            <input
              type="date"
              className="form-control"
              name="menu_date"
              value={form.menu_date}
              onChange={onChange}
              required
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">เมนูหลัก</label>
            <input className="form-control" name="main_menu" value={form.main_menu} onChange={onChange} />
          </div>

          <div className="col-md-3">
            <label className="form-label">เมนูผัด</label>
            <input className="form-control" name="stir_menu" value={form.stir_menu} onChange={onChange} />
          </div>

          <div className="col-md-3">
            <label className="form-label">เมนูต้ม</label>
            <input className="form-control" name="soup_menu" value={form.soup_menu} onChange={onChange} />
          </div>

          <div className="col-md-3">
            <label className="form-label">เมนูทอด</label>
            <input className="form-control" name="fried_menu" value={form.fried_menu} onChange={onChange} />
          </div>

          <div className="col-md-3">
            <label className="form-label">ของหวาน</label>
            <input className="form-control" name="dessert_menu" value={form.dessert_menu} onChange={onChange} />
          </div>

          <div className="col-md-6">
            <label className="form-label">หมายเหตุ</label>
            <input className="form-control" name="note" value={form.note} onChange={onChange} />
          </div>
        </div>

        <button className="btn btn-primary mt-3 w-100">
          {editingId ? "บันทึกการแก้ไข" : "บันทึกเมนู"}
        </button>
      </form>

      {/* ===== table ===== */}
      <h5 className="fw-bold mb-3">รายการเมนูทั้งหมด</h5>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>วันที่ (พ.ศ.)</th>
              <th>เมนูหลัก</th>
              <th>เมนูผัด</th>
              <th>เมนูต้ม</th>
              <th>เมนูทอด</th>
              <th>ของหวาน</th>
              <th>หมายเหตุ</th>
              <th width="120">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {menus.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  ไม่มีข้อมูล
                </td>
              </tr>
            )}

            {menus.map(m => (
              <tr key={m.daily_menu_id}>
                <td>{formatThaiDate(m.menu_date)}</td>
                <td>{m.main_menu || "-"}</td>
                <td>{m.stir_menu || "-"}</td>
                <td>{m.soup_menu || "-"}</td>
                <td>{m.fried_menu || "-"}</td>
                <td>{m.dessert_menu || "-"}</td>
                <td>{m.note || "-"}</td>
                <td className="text-center">
                  <button className="btn btn-sm btn-warning me-1" onClick={() => handleEdit(m)}>
                    แก้ไข
                  </button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(m.daily_menu_id)}>
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
