import React, { useEffect, useState } from "react";
import API from "../../api/api";

/* ================== helper ================== */
/* วันที่วันนี้ YYYY-MM-DD (ใช้กับ input type="date") */
function todayISO() {
  return new Date().toISOString().split("T")[0];
}

/* แปลงวันที่เป็น พ.ศ. สำหรับแสดงผล */
function formatThaiDate(dateStr) {
  if (!dateStr) return "-";

  const d = new Date(dateStr);
  const day = d.getDate().toString().padStart(2, "0");
  const month = (d.getMonth() + 1).toString().padStart(2, "0");
  const year = d.getFullYear() + 543; // ✅ พ.ศ.

  return `${day}/${month}/${year}`;
}

/* ================== component ================== */
export default function TeacherDailyMenu() {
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
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState(null);

  /* โหลดเมนูของครู */
  async function loadMenus() {
    try {
      const res = await API.get("/teacher/daily-menu");
      setMenus(res.data || []);
    } catch (err) {
      console.error("loadMenus error:", err);
    }
  }

  useEffect(() => {
    loadMenus();
  }, []);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  /* เพิ่ม / แก้ไขเมนู */
  async function onSubmit(e) {
    e.preventDefault();

    try {
      await API.post("/teacher/daily-menu", form);

      setMsg({
        type: "success",
        text: editing ? "แก้ไขเมนูเรียบร้อย" : "บันทึกเมนูเรียบร้อย"
      });

      setEditing(false);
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
    } catch (err) {
      console.error(err);
      setMsg({ type: "danger", text: "บันทึกไม่สำเร็จ" });
    }
  }

  /* เลือกเมนูมาแก้ไข */
  function handleEdit(menu) {
    setEditing(true);
    setForm({
      menu_date: menu.menu_date?.split("T")[0], // กันกรณีเป็น ISO
      main_menu: menu.main_menu || "",
      stir_menu: menu.stir_menu || "",
      soup_menu: menu.soup_menu || "",
      fried_menu: menu.fried_menu || "",
      dessert_menu: menu.dessert_menu || "",
      note: menu.note || ""
    });
  }

  return (
    <div className="container my-4">
      <h4 className="mb-3">เมนูอาหารกลางวัน</h4>

      {msg && (
        <div className={`alert alert-${msg.type}`}>
          {msg.text}
        </div>
      )}

      {/* ===== ฟอร์มเมนู ===== */}
      <form onSubmit={onSubmit} className="card p-3 mb-4">
        <div className="mb-2">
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

        <input
          className="form-control mb-2"
          name="main_menu"
          placeholder="เมนูหลัก"
          value={form.main_menu}
          onChange={onChange}
        />

        <input
          className="form-control mb-2"
          name="stir_menu"
          placeholder="เมนูผัด"
          value={form.stir_menu}
          onChange={onChange}
        />

        <input
          className="form-control mb-2"
          name="soup_menu"
          placeholder="เมนูต้ม"
          value={form.soup_menu}
          onChange={onChange}
        />

        <input
          className="form-control mb-2"
          name="fried_menu"
          placeholder="เมนูทอด"
          value={form.fried_menu}
          onChange={onChange}
        />

        <input
          className="form-control mb-2"
          name="dessert_menu"
          placeholder="ของหวาน / ผลไม้"
          value={form.dessert_menu}
          onChange={onChange}
        />

        <textarea
          className="form-control mb-3"
          name="note"
          placeholder="หมายเหตุ"
          value={form.note}
          onChange={onChange}
        />

        <button className="btn btn-primary">
          {editing ? "บันทึกการแก้ไข" : "บันทึกเมนู"}
        </button>
      </form>

      {/* ===== ตารางรายการ ===== */}
      <div className="card p-3">
        <h5>รายการเมนูย้อนหลัง</h5>

        <table className="table table-bordered mt-2">
          <thead>
            <tr>
              <th width="120">วันที่</th>
              <th>รายการอาหาร</th>
              <th>หมายเหตุ</th>
              <th width="120">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {menus.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  ไม่มีข้อมูล
                </td>
              </tr>
            )}

            {menus.map((m) => (
              <tr key={m.daily_menu_id}>
                {/* ✅ แสดงวันที่เป็น พ.ศ. */}
                <td>{formatThaiDate(m.menu_date)}</td>

                <td>
                  {m.main_menu && <>หลัก: {m.main_menu} / </>}
                  {m.stir_menu && <>ผัด: {m.stir_menu} / </>}
                  {m.soup_menu && <>ต้ม: {m.soup_menu} / </>}
                  {m.fried_menu && <>ทอด: {m.fried_menu} / </>}
                  {m.dessert_menu && <>หวาน: {m.dessert_menu}</>}
                </td>

                <td>{m.note || "-"}</td>

                <td>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleEdit(m)}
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
  );
}
