import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";

export default function AdminEnrollmentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);
  const [msg, setMsg] = useState(null);

  const [form, setForm] = useState({});

  /* ===== load ===== */
  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, []);

  async function load() {
    try {
      const res = await API.get(`/enrollments/${id}`);
      const row = res.data;

      setStatus(row.status);

      const data =
        typeof row.extra_json === "string"
          ? JSON.parse(row.extra_json)
          : row.extra_json || {};

      setForm(data);
    } catch (err) {
      console.error(err);
      setMsg({ type: "danger", text: "โหลดข้อมูลไม่สำเร็จ" });
    } finally {
      setLoading(false);
    }
  }

  function onChange(e) {
    const { name, value } = e.target;
    setForm(s => ({ ...s, [name]: value }));
  }

  async function save() {
    if (status !== "pending") return;

    setSaving(true);
    setMsg(null);
    try {
      await API.put(`/enrollments/${id}`, {
        extra_json: form
      });

      setMsg({ type: "success", text: "บันทึกข้อมูลเรียบร้อย" });
      setTimeout(() => {
        navigate("/admin/enrollments");
      }, 800);
    } catch (err) {
      console.error(err);
      setMsg({ type: "danger", text: "บันทึกไม่สำเร็จ" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="container my-4">กำลังโหลดข้อมูล…</div>;
  }

  return (
    <div className="container my-4">
      <h3 className="mb-3">แก้ไขการสมัครเรียน (Admin)</h3>

      {msg && (
        <div className={`alert alert-${msg.type || "info"}`}>
          {msg.text}
        </div>
      )}

      {status !== "pending" && (
        <div className="alert alert-warning">
          รายการนี้อนุมัติแล้ว ไม่สามารถแก้ไขได้
        </div>
      )}

      <div className="card">
        <div className="card-body">
          {/* ================= เด็ก ================= */}
          <h5>ข้อมูลเด็ก</h5>
          <div className="row g-3">
            <Input label="คำนำหน้า" name="student_prefix" form={form} onChange={onChange} />
            <Input label="ชื่อ" name="student_firstname" form={form} onChange={onChange} />
            <Input label="นามสกุล" name="student_lastname" form={form} onChange={onChange} />
            <Input label="ชื่อเล่น" name="student_nickname" form={form} onChange={onChange} />
            <Input label="เลขบัตรประชาชน" name="student_idcard" form={form} onChange={onChange} />
            <Input label="วันเกิด" name="birth_date" type="date" form={form} onChange={onChange} />
            <Select
              label="ชั้นที่สมัคร"
              name="apply_level"
              form={form}
              onChange={onChange}
              options={["ต่ำกว่า 3 ปี", "อายุ 3 ปี"]}
            />
          </div>

          <hr />

          {/* ================= สุขภาพ / สิทธิ์ ================= */}
          <h5>สุขภาพ / สิทธิ์</h5>
          <div className="row g-3">
            <Input label="ศาสนา" name="religion" form={form} onChange={onChange} />
            <Input label="เชื้อชาติ" name="ethnicity" form={form} onChange={onChange} />
            <Input label="สัญชาติ" name="nationality" form={form} onChange={onChange} />
            <Input label="กรุ๊ปเลือด" name="blood_group" form={form} onChange={onChange} />
            <Input label="วัคซีน" name="vaccine" form={form} onChange={onChange} />
            <Input label="โรคประจำตัว" name="congenital_disease" form={form} onChange={onChange} />
            <Input label="สิทธิ์เบิกค่ารักษา" name="reimbursement_medical" form={form} onChange={onChange} />
            <Input label="สิทธิ์เบิกค่าเรียน" name="reimbursement_study" form={form} onChange={onChange} />
          </div>

          <hr />

          {/* ================= มารดา ================= */}
          <h5>ข้อมูลมารดา</h5>
          <div className="row g-3">
            <Input label="คำนำหน้า" name="mother_prefix" form={form} onChange={onChange} />
            <Input label="ชื่อ" name="mother_firstname" form={form} onChange={onChange} />
            <Input label="นามสกุล" name="mother_lastname" form={form} onChange={onChange} />
            <Input label="โทรศัพท์" name="mother_phone" form={form} onChange={onChange} />
            <Input label="อาชีพ" name="mother_job" form={form} onChange={onChange} />
            <Input label="รายได้" name="mother_income" form={form} onChange={onChange} />
          </div>

          <hr />

          {/* ================= บิดา ================= */}
          <h5>ข้อมูลบิดา</h5>
          <div className="row g-3">
            <Input label="คำนำหน้า" name="father_prefix" form={form} onChange={onChange} />
            <Input label="ชื่อ" name="father_firstname" form={form} onChange={onChange} />
            <Input label="นามสกุล" name="father_lastname" form={form} onChange={onChange} />
            <Input label="โทรศัพท์" name="father_phone" form={form} onChange={onChange} />
            <Input label="อาชีพ" name="father_job" form={form} onChange={onChange} />
            <Input label="รายได้" name="father_income" form={form} onChange={onChange} />
          </div>

          <hr />

          <div className="mt-4 d-flex gap-2">
            <button
              className="btn btn-primary"
              disabled={saving || status !== "pending"}
              onClick={save}
            >
              {saving ? "กำลังบันทึก..." : "บันทึก"}
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/admin/enrollments")}
            >
              ย้อนกลับ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= helper components ================= */

function Input({ label, name, form, onChange, type = "text" }) {
  return (
    <div className="col-md-4">
      <label className="form-label">{label}</label>
      <input
        type={type}
        name={name}
        value={form[name] || ""}
        onChange={onChange}
        className="form-control"
      />
    </div>
  );
}

function Select({ label, name, form, onChange, options }) {
  return (
    <div className="col-md-4">
      <label className="form-label">{label}</label>
      <select
        name={name}
        value={form[name] || ""}
        onChange={onChange}
        className="form-select"
      >
        <option value="">-- เลือก --</option>
        {options.map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
