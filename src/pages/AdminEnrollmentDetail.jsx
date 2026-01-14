import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

/* ===== helper แปลง path windows → url ===== */
function fileUrl(file) {
  if (!file) return "";
  if (typeof file === "object" && file.path) {
    return "http://localhost:4000" + file.path;
  }

  // ✅ ถ้าเป็น string (รองรับข้อมูลเก่า)
  if (typeof file === "string") {
    return "http://localhost:4000" + file.replace(/\\/g, "/");
  }

  return "";
}

function formatThaiDate(date) {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

export default function AdminEnrollmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [row, setRow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rejectReason, setRejectReason] = useState("");

  useEffect(() => {
    load();
  }, [id]);

  async function load() {
    try {
      const res = await API.get(`/enrollments/${id}`);
      setRow(res.data);
    } catch (err) {
      console.error(err);
      alert("โหลดข้อมูลไม่สำเร็จ");
    } finally {
      setLoading(false);
    }
  }

  async function approve() {
    if (!window.confirm("ยืนยันอนุมัติใบสมัครนี้และสร้างข้อมูลเด็ก?")) return;
    try {
      await API.put(`/enrollments/${id}/approve`);
      alert("อนุมัติเรียบร้อย");
      navigate("/admin/enrollments");
    } catch (err) {
      alert("อนุมัติไม่สำเร็จ");
    }
  }

  async function reject() {
    if (!rejectReason.trim()) {
      alert("กรุณาระบุเหตุผลการปฏิเสธ");
      return;
    }
    if (!window.confirm("ยืนยันปฏิเสธใบสมัครนี้?")) return;

    try {
      await API.put(`/enrollments/${id}/reject`, { note: rejectReason });
      alert("ปฏิเสธใบสมัครแล้ว");
      navigate("/admin/enrollments");
    } catch (err) {
      alert("ปฏิเสธไม่สำเร็จ");
    }
  }

  if (loading) return <div className="container mt-4">กำลังโหลด...</div>;
  if (!row) return <div className="container mt-4">ไม่พบข้อมูล</div>;

  const data =
    typeof row.extra_json === "string"
      ? JSON.parse(row.extra_json)
      : row.extra_json || {};

  const files =
    typeof row.files_json === "string"
      ? JSON.parse(row.files_json)
      : row.files_json || {};

  return (
    <div className="container my-4">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        ← กลับ
      </button>

      <h3 className="mb-3">รายละเอียดใบสมัคร</h3>

      {/* ===== ข้อมูลเด็ก ===== */}
      <div className="card mb-3">
        <div className="card-header">ข้อมูลเด็ก</div>
        <div className="card-body">
          <p><b>ชื่อ:</b> {data.student_prefix}{data.student_firstname} {data.student_lastname}</p>
          <p><b>ชื่อเล่น:</b> {data.student_nickname || "-"}</p>
          <p><b>เลขบัตรประชาชน:</b> {data.student_idcard || "-"}</p>
          <p><b>วันเกิด:</b> {formatThaiDate(data.birth_date)}</p>
          <p><b>ชั้นที่สมัคร:</b> {data.apply_level || "-"}</p>
          <p><b>น้ำหนัก:</b> {data.birth_weight || "-"} กก.</p>
          <p><b>ส่วนสูง:</b> {data.birth_height || "-"} ซม.</p>
          <p><b>เชื้อชาติ:</b> {data.ethnicity || "-"}</p>
          <p><b>สัญชาติ:</b> {data.nationality || "-"}</p>
          <p><b>ศาสนา:</b> {data.religion || "-"}</p>
          <p><b>หมู่เลือด:</b> {data.blood_group || "-"}</p>
          <p><b>การได้รับวัคซีน:</b> {data.vaccine || "-"}</p>
          <p><b>โรคประจำตัว:</b> {data.congenital_disease || "-"}</p>
          <p><b>อาหารที่แพ้:</b> {data.food_allergy || "-"}</p>
          <p><b>รับประทานอาหารเองได้:</b> {data.eat_self || "-"}</p>
          <p><b>บอกความต้องการได้:</b> {data.needs_self || "-"}</p>
          <p><b>สุขภาพช่องปาก:</b> {data.oral_health || "-"}</p>
          <p><b>สิทธิการเบิกค่าเล่าเรียน:</b> {data.reimbursement_study || "-"}</p>
          <p><b>สิทธิการรักษาพยาบาล:</b> {data.reimbursement_medical || "-"}</p>
        </div>
      </div>

      {/* ===== ที่อยู่เด็ก ===== */}
      <div className="card mb-3">
        <div className="card-header">ที่อยู่เด็ก</div>
        <div className="card-body">
          <p><b>ทะเบียนบ้าน:</b> {data.reg_house_no} หมู่ {data.reg_moo} ต.{data.reg_tambon} อ.{data.reg_amphur} จ.{data.reg_province}</p>
          <p><b>ที่อยู่ปัจจุบัน:</b> {data.curr_house_no} หมู่ {data.curr_moo} ต.{data.curr_tambon} อ.{data.curr_amphur} จ.{data.curr_province}</p>
        </div>
      </div>

      {/* ===== มารดา ===== */}
      <div className="card mb-3">
        <div className="card-header">ข้อมูลมารดา</div>
        <div className="card-body">
          <p><b>ชื่อ:</b> {data.mother_prefix}{data.mother_firstname} {data.mother_lastname}</p>
    <p><b>เลขบัตรประชาชน:</b> {data.mother_idcard || "-"}</p>
    <p><b>วันเกิด:</b> {formatThaiDate(data.mother_birthdate)}</p>
    <p><b>เชื้อชาติ:</b> {data.mother_ethnicity || "-"}</p>
    <p><b>สัญชาติ:</b> {data.mother_nationality || "-"}</p>
    <p><b>ศาสนา:</b> {data.mother_religion || "-"}</p>
    <p><b>หมู่เลือด:</b> {data.mother_blood || "-"}</p>
    <p><b>โทรศัพท์:</b> {data.mother_phone || "-"}</p>
    <p><b>อาชีพ:</b> {data.mother_job || "-"}</p>
    <p><b>รายได้:</b> {data.mother_income || "-"}</p>

    <p>
      <b>ทะเบียนบ้าน:</b>{" "}
      {data.mother_reg_house_no} หมู่ {data.mother_reg_moo} ต.{data.mother_reg_tambon}
      {" "}อ.{data.mother_reg_amphur} จ.{data.mother_reg_province}
    </p>

    <p>
      <b>ที่อยู่ปัจจุบัน:</b>{" "}
      {data.mother_curr_house_no} หมู่ {data.mother_curr_moo} ต.{data.mother_curr_tambon}
      {" "}อ.{data.mother_curr_amphur} จ.{data.mother_curr_province}
    </p>
  </div>
</div>

      {/* ===== บิดา ===== */}
      <div className="card mb-3">
        <div className="card-header">ข้อมูลบิดา</div>
        <div className="card-body">
           <p><b>ชื่อ:</b> {data.father_prefix}{data.father_firstname} {data.father_lastname}</p>
    <p><b>เลขบัตรประชาชน:</b> {data.father_idcard || "-"}</p>
    <p><b>วันเกิด:</b> {formatThaiDate(data.father_birthdate)}</p>
    <p><b>เชื้อชาติ:</b> {data.father_ethnicity || "-"}</p>
    <p><b>สัญชาติ:</b> {data.father_nationality || "-"}</p>
    <p><b>ศาสนา:</b> {data.father_religion || "-"}</p>
    <p><b>หมู่เลือด:</b> {data.father_blood || "-"}</p>
    <p><b>โทรศัพท์:</b> {data.father_phone || "-"}</p>
    <p><b>อาชีพ:</b> {data.father_job || "-"}</p>
    <p><b>รายได้:</b> {data.father_income || "-"}</p>

    <p>
      <b>ทะเบียนบ้าน:</b>{" "}
      {data.father_reg_house_no} หมู่ {data.father_reg_moo} ต.{data.father_reg_tambon}
      {" "}อ.{data.father_reg_amphur} จ.{data.father_reg_province}
    </p>

    <p>
      <b>ที่อยู่ปัจจุบัน:</b>{" "}
      {data.father_curr_house_no} หมู่ {data.father_curr_moo} ต.{data.father_curr_tambon}
      {" "}อ.{data.father_curr_amphur} จ.{data.father_curr_province}
    </p>
  </div>
</div>

      {/* ===== ผู้รับส่ง ===== */}
      <div className="card mb-3">
        <div className="card-header">ผู้รับส่ง</div>
        <div className="card-body">
          <p><b>ชื่อ:</b> {data.sender_prefix}{data.sender_firstname} {data.sender_lastname}</p>
          <p><b>ความสัมพันธ์:</b> {data.sender_relation}</p>
          <p><b>โทรศัพท์:</b> {data.sender_phone}</p>
        </div>
      </div>

      <div className="card mb-3">
        <div className="card-header">เด็กอยู่ในความดูแล</div>
        <div className="card-body">
          <p><b>ผู้รับผิดชอบดูแล:</b> {data.care_responsible || "-"}</p>
          <p><b>คำนำหน้า:</b> {data.caregiver_prefix || "-"}</p>
          <p><b>ชื่อผู้อุปการะ:</b> {data.caregiver_firstname || "-"}</p>
          <p><b>นามสกุลผู้อุปการะ:</b> {data.caregiver_lastname || "-"}</p>
          <p><b>อาชีพ:</b> {data.caregiver_job || "-"}</p>
          <p><b>รายได้:</b> {data.caregiver_income || "-"}</p>
          <p><b>เบอร์โทรศัพท์:</b> {data.caregiver_phone || "-"}</p>
        </div>
      </div>



      {/* ===== เอกสารแนบ ===== */}
      <div className="card mb-3">
        <div className="card-header">เอกสารแนบ</div>
        <div className="card-body">
          <ul>
            {Object.entries(files).map(([k, v]) => (
              <li key={k}>
                {k} :
                <a href={fileUrl(v)} target="_blank" rel="noreferrer"> ดูไฟล์</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ===== ปุ่มจัดการ ===== */}
      <div className="card">
        <div className="card-body">
          <p><b>สถานะ:</b> {row.status}</p>

          <div className="mb-3">
            <label className="form-label">เหตุผลการปฏิเสธ (ถ้ามี)</label>
            <textarea
              className="form-control"
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />
          </div>

          <button className="btn btn-success me-2" onClick={approve}>
            ✅ อนุมัติ 
          </button>

          <button className="btn btn-danger" onClick={reject}>
            ❌ ไม่อนุมัติ 
          </button>
        </div>
      </div>
    </div>
  );
}
