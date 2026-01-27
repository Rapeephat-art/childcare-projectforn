import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

export default function Enrollment() {
  const initial = {
    /* ===== ข้อมูลเด็ก ===== */
    apply_level: "",
    student_prefix: "",
    student_firstname: "",
    student_lastname: "",
    student_nickname: "",
    student_idcard: "",
    birth_date: "",
    birth_weight: "",
    birth_height: "",
    oral_health: "",
    treatment: "",
    eat: "",
    eat_self: "",
    needs_self: "",
    reimbursement_study: "",
    reimbursement_medical: "",
    religion: "",                  // ศาสนา
    ethnicity: "",                 // เชื้อชาติ
    nationality: "",               // สัญชาติ
    vaccine: "",                  // การได้รับวัคซีน
    blood_group: "",               // หมู่เลือด
    congenital_disease: "",        // โรคประจำตัว
    food_allergy: "",              // อาหารที่แพ้
    can_eat_self: "",              // รับประทานอาหารเองได้
    can_express_need: "",          // บอกความต้องการได้ (ปัสสาวะ/อุจจาระ)
    tuition_right: "",             // สิทธิการเบิกค่าเล่าเรียน
    medical_right: "",             // สิทธิการเบิกค่ารักษาพยาบาล
    /* ===== ที่อยู่เด็ก ===== */
    reg_house_no: "",
    reg_moo: "",
    reg_tambon: "",
    reg_amphur: "",
    reg_province: "",
    curr_house_no: "",
    curr_moo: "",
    curr_tambon: "",
    curr_amphur: "",
    curr_province: "",

    /* ===== มารดา ===== */
    mother_prefix: "",
    mother_firstname: "",
    mother_lastname: "",
    mother_idcard: "",
    mother_birthdate: "",
    mother_ethnicity: "",
    mother_nationality: "",
    mother_religion: "",
    mother_blood: "",
    mother_phone: "",
    mother_job: "",
    mother_income: "",
    mother_reg_house_no: "",
    mother_reg_moo: "",
    mother_reg_tambon: "",
    mother_reg_amphur: "",
    mother_reg_province: "",
    mother_curr_house_no: "",
    mother_curr_moo: "",
    mother_curr_tambon: "",
    mother_curr_amphur: "",
    mother_curr_province: "",

    /* ===== บิดา ===== */
    father_prefix: "",
    father_firstname: "",
    father_lastname: "",
    father_idcard: "",
    father_birthdate: "",
    father_ethnicity: "",
    father_nationality: "",
    father_religion: "",
    father_blood: "",
    father_phone: "",
    father_job: "",
    father_income: "",
    father_reg_house_no: "",
    father_reg_moo: "",
    father_reg_tambon: "",
    father_reg_amphur: "",
    father_reg_province: "",
    father_curr_house_no: "",
    father_curr_moo: "",
    father_curr_tambon: "",
    father_curr_amphur: "",
    father_curr_province: "",

    /* ===== ความดูแล ===== */
    care_responsible: "",
    caregiver_prefix: "",
    caregiver_firstname: "",
    caregiver_lastname: "",
    caregiver_job: "",
    caregiver_income: "",
    caregiver_phone: "",

    /* ===== ผู้รับส่ง ===== */
    sender_prefix: "",
    sender_firstname: "",
    sender_lastname: "",
    sender_relation: "",
    sender_phone: ""
  };

  const [form, setForm] = useState(initial);
  const [msg, setMsg] = useState(null);
  const [myEnrollment, setMyEnrollment] = useState(null);
  const [errors, setErrors] = useState({});

  const needCaregiver =
    form.care_responsible === "ญาติ"

  /* ===== ไฟล์แนบ ===== */
  const [files, setFiles] = useState({
    child_birth_certificate: null,
    child_house_reg: null,
    father_idcard_file: null,
    father_house_reg: null,
    mother_idcard_file: null,
    mother_house_reg: null,
  });

  useEffect(() => {
    loadMyEnrollment();
  }, []);

  async function loadMyEnrollment() {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await API.get("/enrollments/my");
      setMyEnrollment(res.data?.[0] || null);
    } catch {
      setMyEnrollment(null);
    }
  }

  function calcApplyLevel(birthDateStr) {
    if (!birthDateStr) return "";

    const birth = new Date(birthDateStr);

    // 3 ขวบ : 17 พ.ค. 2564 – 16 พ.ค. 2565
    const start3 = new Date("2021-05-17");
    const end3 = new Date("2022-05-16");

    // ต่ำกว่า 3 ปี : หลัง 16 พ.ค. 2565
    const startUnder3 = new Date("2022-05-17");

    if (birth >= start3 && birth <= end3) {
      return "อายุ 3 ปี";
    }

    if (birth >= startUnder3) {
      return "ต่ำกว่า 3 ปี";
    }

    return "นอกเกณฑ์ปีนี้";
  }


  function onChange(e) {
    setForm(s => ({ ...s, [e.target.name]: e.target.value }));
  }

  function onFileChange(e) {
    setFiles(s => ({ ...s, [e.target.name]: e.target.files[0] }));
  }

  function validateForm() {
  const e = {};
  const noSpaceNoSpecial = /^[A-Za-zก-๙0-9]+$/;
  const onlyNumber = /^\d+$/;
  const idCard13 = /^\d{13}$/;
  const phone10 = /^0\d{9}$/;

  /* ================= ข้อมูลเด็ก ================= */
  if (!form.apply_level) e.apply_level = "กรุณาเลือกชั้นที่สมัคร";

  if (!form.student_prefix) e.student_prefix = "กรุณาเลือกคำนำหน้า";

  if (!form.student_firstname || !noSpaceNoSpecial.test(form.student_firstname))
    e.student_firstname = "ชื่อเด็กห้ามเว้นวรรค/อักขระพิเศษ";

  if (!form.student_lastname || !noSpaceNoSpecial.test(form.student_lastname))
    e.student_lastname = "นามสกุลเด็กห้ามเว้นวรรค/อักขระพิเศษ";

  if (!form.student_nickname || !noSpaceNoSpecial.test(form.student_nickname))
    e.student_nickname = "ชื่อเล่นห้ามเว้นวรรค/อักขระพิเศษ";

  if (!idCard13.test(form.student_idcard))
    e.student_idcard = "เลขบัตรประชาชนต้องเป็นตัวเลข 13 หลัก";

  if (!form.birth_date) e.birth_date = "กรุณาเลือกวันเกิด";

  if (!form.ethnicity) e.ethnicity = "กรุณากรอกเชื้อชาติ";
  if (!form.nationality) e.nationality = "กรุณากรอกสัญชาติ";
  if (!form.religion) e.religion = "กรุณากรอกศาสนา";

  if (!form.blood_group) e.blood_group = "กรุณาเลือกหมู่เลือด";
  if (!form.vaccine) e.vaccine = "กรุณาเลือกสถานะวัคซีน";

  if (!form.congenital_disease)
  e.congenital_disease = "กรุณาระบุโรคประจำตัว (ถ้าไม่มีให้ใส่ -)";

  if (!form.eat_self) e.eat_self = "กรุณาเลือกการรับประทานอาหาร";
  if (!form.needs_self) e.needs_self = "กรุณาเลือกความสามารถบอกความต้องการ";
  if (!form.oral_health) e.oral_health = "กรุณาเลือกสุขภาพช่องปาก";

  if (!form.reimbursement_study)
    e.reimbursement_study = "กรุณาเลือกสิทธิการเบิกค่าเล่าเรียน";

  if (!form.reimbursement_medical)
    e.reimbursement_medical = "กรุณาเลือกสิทธิการรักษาพยาบาล";

  /* ================= ที่อยู่เด็ก ================= */
  [
    "reg_house_no",
    "reg_moo",
    "reg_tambon",
    "reg_amphur",
    "reg_province",
    "curr_house_no",
    "curr_moo",
    "curr_tambon",
    "curr_amphur",
    "curr_province"
  ].forEach((f) => {
    if (!form[f]) e[f] = "กรุณากรอกข้อมูลที่อยู่ให้ครบ";
  });

  /* ================= มารดา ================= */
  if (!form.mother_prefix) e.mother_prefix = "กรุณาเลือกคำนำหน้ามารดา";

  if (!form.mother_firstname || !noSpaceNoSpecial.test(form.mother_firstname))
    e.mother_firstname = "ชื่อมารดาห้ามเว้นวรรค/อักขระพิเศษ";

  if (!form.mother_lastname || !noSpaceNoSpecial.test(form.mother_lastname))
    e.mother_lastname = "นามสกุลมารดาห้ามเว้นวรรค/อักขระพิเศษ";

  if (!idCard13.test(form.mother_idcard))
    e.mother_idcard = "เลขบัตรประชาชนมารดาไม่ถูกต้อง";

  if (!form.mother_birthdate)
    e.mother_birthdate = "กรุณาเลือกวันเกิดมารดา";

  if (!form.mother_ethnicity) e.mother_ethnicity = "กรุณากรอกเชื้อชาติมารดา";
  if (!form.mother_nationality) e.mother_nationality = "กรุณากรอกสัญชาติมารดา";
  if (!form.mother_religion) e.mother_religion = "กรุณากรอกศาสนามารดา";
  if (!form.mother_blood) e.mother_blood = "กรุณาเลือกหมู่เลือดมารดา";

  if (!phone10.test(form.mother_phone))
    e.mother_phone = "เบอร์โทรมารดาต้องขึ้นต้นด้วย 0 และมี 10 หลัก";

  /* ================= บิดา ================= */
  if (!form.father_prefix) e.father_prefix = "กรุณาเลือกคำนำหน้าบิดา";

  if (!form.father_firstname || !noSpaceNoSpecial.test(form.father_firstname))
    e.father_firstname = "ชื่อบิดาห้ามเว้นวรรค/อักขระพิเศษ";

  if (!form.father_lastname || !noSpaceNoSpecial.test(form.father_lastname))
    e.father_lastname = "นามสกุลบิดาห้ามเว้นวรรค/อักขระพิเศษ";

  if (!idCard13.test(form.father_idcard))
    e.father_idcard = "เลขบัตรประชาชนบิดาไม่ถูกต้อง";

  if (!form.father_birthdate)
    e.father_birthdate = "กรุณาเลือกวันเกิดบิดา";

  if (!form.father_ethnicity) e.father_ethnicity = "กรุณากรอกเชื้อชาติบิดา";
  if (!form.father_nationality) e.father_nationality = "กรุณากรอกสัญชาติบิดา";
  if (!form.father_religion) e.father_religion = "กรุณากรอกศาสนาบิดา";
  if (!form.father_blood) e.father_blood = "กรุณาเลือกหมู่เลือดบิดา";

  if (!phone10.test(form.father_phone))
    e.father_phone = "เบอร์โทรบิดาต้องขึ้นต้นด้วย 0 และมี 10 หลัก";

  /* ================= ผู้ดูแล ================= */
  if (!form.care_responsible)
    e.care_responsible = "กรุณาเลือกผู้รับผิดชอบดูแลเด็ก";

  if (["ญาติ"].includes(form.care_responsible)) {
    if (!form.caregiver_prefix)
      e.caregiver_prefix = "กรุณาเลือกคำนำหน้าผู้อุปการะ";

   // ===== ผู้อุปการะ (ไม่บังคับ) =====
if (form.caregiver_firstname && !noSpaceNoSpecial.test(form.caregiver_firstname)) {

  e.caregiver_firstname = "ชื่อผู้อุปการะห้ามมีเว้นวรรคหรืออักขระพิเศษ";
}

if (form.caregiver_phone && !/^0\d{9}$/.test(form.caregiver_phone)) {
  e.caregiver_phone = "เบอร์โทรผู้อุปการะต้องขึ้นต้นด้วย 0 และมี 10 หลัก";
}

  }

  /* ================= ผู้รับส่ง ================= */
  if (!form.sender_prefix) e.sender_prefix = "กรุณาเลือกคำนำหน้าผู้รับส่ง";
  if (!form.sender_firstname) e.sender_firstname = "กรุณากรอกชื่อผู้รับส่ง";
  if (!form.sender_lastname) e.sender_lastname = "กรุณากรอกนามสกุลผู้รับส่ง";
  if (!form.sender_relation) e.sender_relation = "กรุณากรอกความสัมพันธ์";

  if (!phone10.test(form.sender_phone))
    e.sender_phone = "เบอร์โทรผู้รับส่งไม่ถูกต้อง";

  /* ================= เอกสารแนบ ================= */
  const requiredFiles = [
    "child_birth_certificate",
    "child_house_reg",
    "father_idcard_file",
    "father_house_reg",
    "mother_idcard_file",
    "mother_house_reg"
  ];

  requiredFiles.forEach((f) => {
    if (!files[f]) {
      e[f] = "ต้องแนบเอกสาร";
    }
  });

  setErrors(e);
  return Object.keys(e).length === 0;
}

  async function handleSubmit() {
    if (!validateForm()) {
      setMsg({ type: "danger", text: "กรุณากรอกข้อมูลให้ครบและถูกต้อง" });
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setMsg({ type: "danger", text: "กรุณาเข้าสู่ระบบก่อนสมัครเรียน" });
      return;
    }

    if (myEnrollment) {
      setMsg({ type: "warning", text: "คุณสมัครไปแล้ว" });
      return;
    }

    try {
      const fd = new FormData();
      fd.append("payload", JSON.stringify(form));
      Object.entries(files).forEach(([k, f]) => f && fd.append(k, f));

      await API.post("/enrollments", fd);
      setMsg({ type: "success", text: "สมัครเรียนเรียบร้อย" });
      loadMyEnrollment();
    } catch {
      setMsg({ type: "danger", text: "สมัครเรียนไม่สำเร็จ" });
    }
  }

  return (
    <div className="container my-5" style={{ zIndex: 10 }}>
      <h2 className="mb-4">แบบฟอร์มสมัครเข้าเรียน</h2>

      <Link to="/enrollments/my" className="btn btn-outline-primary mb-3">
        ตรวจสอบสถานะการสมัคร
      </Link>

      {myEnrollment && (
        <div className="alert alert-info">
          สถานะการสมัคร: <b>{myEnrollment.status}</b>
          {myEnrollment.status === "rejected" && (
            <div className="text-danger mt-2">
              เหตุผล: {myEnrollment.note}
            </div>
          )}
        </div>
      )}
      {msg && (
        <div className={`alert alert-${msg.type}`}>  {msg.text} </div>)}


      <form onSubmit={(e) => e.preventDefault()}>
        {/* ================= ข้อมูลเด็ก ================= */}
        <div className="card mb-3"><div className="card-body">

          <h5>ข้อมูลเด็ก</h5>
          <select className="form-select mb-2" name="apply_level" value={form.apply_level} disabled>   
            <option value="">ชั้นที่สมัคร</option>
            <option value="ต่ำกว่า 3 ปี">ต่ำกว่า 3 ปี</option>
            <option value="อายุ 3 ปี">อายุ 3 ปี</option>
          </select>
          {/* ส่งค่าจริงไป backend */}
          <input type="hidden" name="apply_level" value={form.apply_level} />


          <label>คำนำหน้า <span className="text-danger">*</span></label>
          <select className={`form-select mb-2 ${errors.student_prefix ? "is-invalid" : ""}`}
            name="student_prefix"
            value={form.student_prefix}
            onChange={onChange}
          >
            <option value="">-- เลือก --</option>
            <option value="เด็กชาย">เด็กชาย</option>
            <option value="เด็กหญิง">เด็กหญิง</option>
          </select>
          <div className="invalid-feedback">{errors.student_prefix}</div>


          <label>ชื่อเด็ก <span className="text-danger">*</span></label>
          <input className={`form-control mb-2 ${errors.student_firstname ? "is-invalid" : ""}`}
            name="student_firstname"
            value={form.student_firstname}
            onChange={(e) => {
              const v = e.target.value.replace(/[^A-Za-zก-๙0-9]/g, "");
              setForm(s => ({ ...s, student_firstname: v }));
          }}
        />
          <div className="invalid-feedback">{errors.student_firstname}</div>


          <label>นามสกุลเด็ก <span className="text-danger">*</span></label>
          <input className={`form-control mb-2 ${errors.student_lastname ? "is-invalid" : ""}`}
            name="student_lastname"
            value={form.student_lastname}
            onChange={(e) => {
              const v = e.target.value.replace(/[^A-Za-zก-๙0-9]/g, "");
              setForm(s => ({ ...s, student_lastname: v }));
            }}
         />
          <div className="invalid-feedback">{errors.student_lastname}</div>


          <label>ชื่อเล่น <span className="text-danger">*</span></label>
          <input className={`form-control mb-2 ${errors.student_nickname ? "is-invalid" : ""}`}
            name="student_nickname"
            value={form.student_nickname}
            onChange={(e) => {
              const v = e.target.value.replace(/[^A-Za-zก-๙0-9]/g, "");
              setForm(s => ({ ...s, student_nickname: v }));
            }}
        />
          <div className="invalid-feedback">{errors.student_nickname}</div>

          <label>เลขบัตรประชาชน <span className="text-danger">*</span></label>
          <input className={`form-control mb-2 ${errors.student_idcard ? "is-invalid" : ""}`}
            maxLength={13}
            value={form.student_idcard}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "");
              setForm(s => ({ ...s, student_idcard: v }));
            }}
          />
          <div className="invalid-feedback">{errors.student_idcard}</div>


          <label>วันเดือนปีเกิด <span className="text-danger">*</span></label>
          <input
            type="date"
            className={`form-control mb-2 ${errors.birth_date ? "is-invalid" : ""}`}
            value={form.birth_date}
            onChange={(e) => {
              const value = e.target.value;
              setForm(s => ({
                ...s,
                birth_date: value,
                apply_level: calcApplyLevel(value)
              }));
            }}
          />
          <div className="invalid-feedback">{errors.birth_date}</div>

          <label className="form-label">น้ำหนัก </label>
          <input className={`form-control mb-2 ${errors.birth_weight ? "is-invalid" : ""}`} name="birth_weight" value={form.birth_weight} onChange={onChange} placeholder="น้ำหนัก" />
          <label className="form-label">ส่วนสูง </label>
          <input className={`form-control mb-2 ${errors.birth_height ? "is-invalid" : ""}`} name="birth_height" value={form.birth_height} onChange={onChange} placeholder="ส่วนสูง" />

          <label className="form-label">เชื้อชาติ <span className="text-danger">*</span></label>
          <input className={`form-control mb-2 ${errors.ethnicity ? "is-invalid" : ""}`} name="ethnicity" value={form.ethnicity || ""} onChange={onChange} placeholder="เชื้อชาติ" />
           <div className="invalid-feedback">{errors.ethnicity}</div>

          <label className="form-label">สัญชาติ <span className="text-danger">*</span></label>
          <input className={`form-control mb-2 ${errors.nationality ? "is-invalid" : ""}`} name="nationality" value={form.nationality || ""} onChange={onChange} placeholder="สัญชาติ" />
          <div className="invalid-feedback">{errors.nationality}</div>

          <label className="form-label">ศาสนา <span className="text-danger">*</span></label>
          <input className={`form-control mb-2 ${errors.religion ? "is-invalid" : ""}`} name="religion" value={form.religion || ""} onChange={onChange} placeholder="ศาสนา" />
           <div className="invalid-feedback">{errors.religion}</div>


          <label>หมู่เลือด <span className="text-danger">*</span></label>
          <select
            className={`form-select mb-2 ${errors.blood_group ? "is-invalid" : ""}`}
            name="blood_group"
            value={form.blood_group}
            onChange={onChange}
          >
            <option value="">-- เลือก --</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="AB">AB</option>
            <option value="O">O</option>
          </select>
          <div className="invalid-feedback">{errors.blood_group}</div>


          <label className="form-label">การได้รับวัคซีน<span className="text-danger">*</span></label>
          <select
            className={`form-select mb-2 ${errors.vaccine ? "is-invalid" : ""}`}
            name="vaccine"
            value={form.vaccine}
            onChange={onChange}
          >
            <option value="">-- เลือก --</option>
            <option value="ได้รับวัคซีนแล้ว">ได้รับวัคซีนแล้ว</option>
            <option value="ยังไม่ได้รับวัคซีน">ยังไม่ได้รับวัคซีน</option>
          </select>


          <label className="form-label">โรคประจำตัว <span className="text-danger">*</span></label>
          <textarea
            className={`form-control mb-2 ${errors.congenital_disease ? "is-invalid" : ""}`}
            name="congenital_disease"
            value={form.congenital_disease}
            onChange={onChange}
          />
          <div className="invalid-feedback">{errors.congenital_disease}</div>


          <div className="mb-3">
            <label>สามารถรับประทานอาหารเองได้ <span className="text-danger">*</span></label>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="eat_self"
                value="ได้"
                checked={form.eat_self === "ได้"}
                onChange={onChange}
              />
              <label className="form-check-label">สามารถรับประทานอาหารเองได้</label>
            </div>

            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="radio"
                name="eat_self"
                value="ไม่ได้"
                checked={form.eat_self === "ไม่ได้"}
                onChange={onChange}
              />
              <label className="form-check-label">ไม่สามารถรับประทานอาหารเองได้</label>
            </div>
            {errors.eat_self && <div className="text-danger">{errors.eat_self}</div>}


            <label>อาหารที่แพ้ <span className="text-danger">*</span></label>
            <input
              className={`form-control mb-2 ${errors.food_allergy ? "is-invalid" : ""}`}
              name="food_allergy"
              value={form.food_allergy}
              onChange={onChange}
              placeholder="อาหารที่แพ้ (ถ้ามี)ให้กรอกไม่มี"
            />
            <div className="invalid-feedback">{errors.food_allergy}</div>
          </div>


          <div className="mb-3">
            <label className="form-label">บอกความต้องการได้ (ปัสสาวะ / อุจจาระ)<span className="text-danger">*</span></label>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="needs_self"
                value="ได้"
                checked={form.needs_self === "ได้"}
                onChange={onChange}
              />
              <label className="form-check-label">บอกได้</label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="needs_self"
                value="ไม่ได้"
                checked={form.needs_self === "ไม่ได้"}
                onChange={onChange}
              />
              <label className="form-check-label">บอกไม่ได้</label>
            </div>
          </div>
          {errors.needs_self && <div className="text-danger">{errors.needs_self}</div>}


          <label className="form-label">สุขภาพช่องปาก <span className="text-danger">*</span></label>
          <div className={`mb-2 ${errors.oral_health ? "is-invalid" : ""}`}>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="oral_health"
                value="ฟันผุ"
                checked={form.oral_health === "ฟันผุ"}
                onChange={onChange}
              />
              <label className="form-check-label">ฟันผุ</label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="oral_health"
                value="ฟันไม่ผุ"
                checked={form.oral_health === "ฟันไม่ผุ"}
                onChange={onChange}
              />
              <label className="form-check-label">ฟันไม่ผุ</label>
            </div>
          </div>
          {errors.oral_health && (<div className="text-danger small">{errors.oral_health}</div>)}


          <div className="mb-3">
            <label className="form-label">สิทธิการเบิกค่าเล่าเรียน<span className="text-danger">*</span></label>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="reimbursement_study"
                value="ได้"
                checked={form.reimbursement_study === "ได้"}
                onChange={onChange}
                id="tuition_yes"
              />
              <label className="form-check-label" htmlFor="tuition_yes">
                ได้
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="reimbursement_study"
                value="ไม่ได้"
                checked={form.reimbursement_study === "ไม่ได้"}
                onChange={onChange}
                id="tuition_no"
              />
              <label className="form-check-label" htmlFor="tuition_no">
                ไม่ได้
              </label>
            </div>


            <label className="form-label mt-2">สิทธิการรักษาพยาบาล<span className="text-danger">*</span></label>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="reimbursement_medical"
                value="ได้"
                checked={form.reimbursement_medical === "ได้"}
                onChange={onChange}
              />
              <label className="form-check-label">ได้</label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="reimbursement_medical"
                value="ไม่ได้"
                checked={form.reimbursement_medical === "ไม่ได้"}
                onChange={onChange}
              />
              <label className="form-check-label">ไม่ได้</label>
            </div>
          </div>
        </div></div>


        {/* ================= ที่อยู่เด็ก ================= */}
        <div className="card mb-3"><div className="card-body">
          <h5>ที่อยู่เด็ก<span className="text-danger">*</span></h5>
          <h6>ทะเบียนบ้าน<span className="text-danger">*</span></h6>
          <input
            className={`form-control mb-2 ${errors.reg_house_no ? "is-invalid" : ""}`}
            name="reg_house_no"
            value={form.reg_house_no}
            onChange={onChange}
            placeholder="บ้านเลขที่ "
          />
          <div className="invalid-feedback">{errors.reg_house_no}</div>

            <label className="form-label">หมู่<span className="text-danger">*</span></label>
          <input
            className={`form-control mb-2 ${errors.reg_moo ? "is-invalid" : ""}`}
            name="reg_moo"
            value={form.reg_moo}
            onChange={onChange}
            placeholder="หมู่ "
          />
          <div className="invalid-feedback">{errors.reg_moo}</div>

            <label className="form-label">ตำบล<span className="text-danger">*</span></label>
          <input
            className={`form-control mb-2 ${errors.reg_tambon ? "is-invalid" : ""}`}
            name="reg_tambon"
            value={form.reg_tambon}
            onChange={onChange}
            placeholder="ตำบล "
          />
          <div className="invalid-feedback">{errors.reg_tambon}</div>

          <label className="form-label">อำเภอ<span className="text-danger">*</span></label>
          <input
            className={`form-control mb-2 ${errors.reg_amphur ? "is-invalid" : ""}`}
            name="reg_amphur"
            value={form.reg_amphur}
            onChange={onChange}
            placeholder="อำเภอ "
          />
          <div className="invalid-feedback">{errors.reg_amphur}</div>

          <label className="form-label">จังหวัด<span className="text-danger">*</span></label>
          <input
            className={`form-control mb-2 ${errors.reg_province ? "is-invalid" : ""}`}
            name="reg_province"
            value={form.reg_province}
            onChange={onChange}
            placeholder="จังหวัด "
          />
          <div className="invalid-feedback">{errors.reg_province}</div>

          <div className="form-check mb-2">
            <input className="form-check-input" type="checkbox" onChange={(e) => e.target.checked && setForm(s => ({
              ...s,
              curr_house_no: s.reg_house_no,
              curr_moo: s.reg_moo,
              curr_tambon: s.reg_tambon,
              curr_amphur: s.reg_amphur,
              curr_province: s.reg_province
            }))} />
            <label className="form-check-label">ที่อยู่ปัจจุบันเหมือนทะเบียนบ้าน</label>
          </div>

          <h6>ที่อยู่ปัจจุบัน</h6>
          <input
            className={`form-control mb-2 ${errors.curr_house_no ? "is-invalid" : ""}`}
            name="curr_house_no"
            value={form.curr_house_no}
            onChange={onChange}
            placeholder="บ้านเลขที่ "
          />

          <input
            className={`form-control mb-2 ${errors.curr_moo ? "is-invalid" : ""}`}
            name="curr_moo"
            value={form.curr_moo}
            onChange={onChange}
            placeholder="หมู่"
          />

          <input
            className={`form-control mb-2 ${errors.curr_tambon ? "is-invalid" : ""}`}
            name="curr_tambon"
            value={form.curr_tambon}
            onChange={onChange}
            placeholder="ตำบล"
          />

          <input
            className={`form-control mb-2 ${errors.curr_amphur ? "is-invalid" : ""}`}
            name="curr_amphur"
            value={form.curr_amphur}
            onChange={onChange}
            placeholder="อำเภอ"
          />

          <input
            className={`form-control mb-2 ${errors.curr_province ? "is-invalid" : ""}`}
            name="curr_province"
            value={form.curr_province}
            onChange={onChange}
            placeholder="จังหวัด"
          />
        </div></div>

        {/* ================= มารดา ================= */}
        <div className="card mb-3">
          <div className="card-body">
            <label>ข้อมูลมารดา<span className="text-danger">*</span></label>
            <select
              className={`form-select mb-2 ${errors.mother_prefix ? "is-invalid" : ""}`}
              name="mother_prefix"
              value={form.mother_prefix}
              onChange={onChange}
            >
              <option value="">คำนำหน้า</option>
              <option value="นาง">นาง</option>
              <option value="นางสาว">นางสาว</option>
            </select>
            <div className="invalid-feedback">{errors.mother_prefix}</div>

            
            <label>ชื่อ <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.mother_firstname ? "is-invalid" : ""}`} name="mother_firstname" value={form.mother_firstname} onChange={onChange} placeholder="ชื่อมารดา" />
            <div className="invalid-feedback">{errors.mother_firstname}</div>

            <label>นามสกุล<span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.mother_lastname ? "is-invalid" : ""}`} name="mother_lastname" value={form.mother_lastname} onChange={onChange} placeholder="นามมารดา" />
            <div className="invalid-feedback">{errors.mother_lastname}</div>

            <label>เลขบัตรประชาชน <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.mother_idcard ? "is-invalid" : ""}`} maxLength={13} name="mother_idcard" value={form.mother_idcard} onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "");
              setForm(s => ({ ...s, mother_idcard: v }));
            }} placeholder="เลขบัตรประชาชน" />
            <div className="invalid-feedback">{errors.mother_idcard}</div>

            <label>วันเดือนปีเกิด <span className="text-danger">*</span></label>
            <input type="date" className={`form-control ${errors.mother_birthdate ? "is-invalid" : ""}`} name="mother_birthdate" value={form.mother_birthdate} onChange={onChange} />
            <div className="invalid-feedback">{errors.mother_birthdate}</div>

            <label>เชื้อชาติ <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.mother_ethnicity ? "is-invalid" : ""}`} name="mother_ethnicity" value={form.mother_ethnicity} onChange={onChange} placeholder="เชื้อชาติ" />
            <div className="invalid-feedback">{errors.mother_ethnicity}</div> 

            <label>สัญชาติ <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.mother_nationality ? "is-invalid" : ""}`} name="mother_nationality" value={form.mother_nationality} onChange={onChange} placeholder="สัญชาติ"/>
            <div className="invalid-feedback">{errors.mother_nationality}</div>

            <label>ศาสนา <span className="text-danger">*</span></label>
            <input
              className={`form-control mb-2 ${errors.mother_religion ? "is-invalid" : ""}`   }
              name="mother_religion"
              value={form.mother_religion}
              onChange={onChange}
              placeholder="ศาสนา"
            />
            <div className="invalid-feedback">{errors.mother_religion}</div>


            <label>หมู่เลือด <span className="text-danger">*</span></label>
            <select
              className={`form-select mb-2 ${errors.mother_blood ? "is-invalid" : ""}`}
              name="mother_blood"
              value={form.mother_blood}
              onChange={onChange}
            >
              <option value="">-- เลือก --</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="AB">AB</option>
              <option value="O">O</option>
            </select>
            <div className="invalid-feedback">{errors.mother_blood}</div>

            <h6 className="mt-3">ที่อยู่ตามทะเบียนบ้าน (มารดา) <span className="text-danger">*</span></h6>

            <label className="form-label">บ้านเลขที่<span className="text-danger">*</span></label>
            <input
              className={`form-control mb-2 ${errors.mother_reg_house_no ? "is-invalid" : ""}`}
              name="mother_reg_house_no"
              value={form.mother_reg_house_no}
              onChange={onChange}
              placeholder="บ้านเลขที่ "
            />
            <div className="invalid-feedback">{errors.mother_reg_house_no}</div>

            <label className="form-label">หมู่<span className="text-danger">*</span></label>
            <input
              className="form-control mb-2"
              name="mother_reg_moo"
              value={form.mother_reg_moo}
              onChange={onChange}
              placeholder="หมู่"
            />
            <div className="invalid-feedback">{errors.mother_reg_house_no}</div>
            
            <label className="form-label">ตำบล<span className="text-danger">*</span></label>
            <input
              className="form-control mb-2"
              name="mother_reg_tambon"
              value={form.mother_reg_tambon}
              onChange={onChange}
              placeholder="ตำบล"
            />
            <div className="invalid-feedback">{errors.mother_reg_tambon}</div>

            <label className="form-label">อำเภอ<span className="text-danger">*</span></label>
            <input
              className="form-control mb-2"
              name="mother_reg_amphur"
              value={form.mother_reg_amphur}
              onChange={onChange}
              placeholder="อำเภอ"
            />
            <div className="invalid-feedback">{errors.mother_reg_amphur}</div>

            <label className="form-label">จังหวัด<span className="text-danger">*</span></label>
            <input
              className="form-control mb-2"
              name="mother_reg_province"
              value={form.mother_reg_province}
              onChange={onChange}
              placeholder="จังหวัด"
            />
            <div className="invalid-feedback">{errors.mother_reg_province}</div>

            <div className="form-check mb-2">
              <input className="form-check-input" type="checkbox" onChange={(e) => e.target.checked && setForm(s => ({
                ...s,
                mother_curr_house_no: s.mother_reg_house_no,
                mother_curr_moo: s.mother_reg_moo,
                mother_curr_tambon: s.mother_reg_tambon,
                mother_curr_amphur: s.mother_reg_amphur,
                mother_curr_province: s.mother_reg_province
              }))} />
              <label className="form-check-label">ที่อยู่ปัจจุบันเหมือนทะเบียนบ้าน</label>
            </div>
            <h6 className="mt-3">ที่อยู่ปัจจุบัน (มารดา)</h6>
            <label className="form-label">บ้านเลขที่</label>
            <input className="form-control mb-2" name="mother_curr_house_no" value={form.mother_curr_house_no} onChange={onChange} placeholder="บ้านเลขที่" />
            <label className="form-label">หมู่</label>
            <input className="form-control mb-2" name="mother_curr_moo" value={form.mother_curr_moo} onChange={onChange} placeholder="หมู่" />
            <label className="form-label">ตำบล</label>
            <input className="form-control mb-2" name="mother_curr_tambon" value={form.mother_curr_tambon} onChange={onChange} placeholder="ตำบล" />
            <label className="form-label">อำเภอ</label>
            <input className="form-control mb-2" name="mother_curr_amphur" value={form.mother_curr_amphur} onChange={onChange} placeholder="อำเภอ" />
            <label className="form-label">จังหวัด</label>
            <input className="form-control mb-2" name="mother_curr_province" value={form.mother_curr_province} onChange={onChange} placeholder="จังหวัด" />

            <label>เบอร์โทรศัพท์ <span className="text-danger">*</span></label>
            <input
              className={`form-control mb-2 ${errors.mother_phone ? "is-invalid" : ""}`}
              maxLength={10}
              value={form.mother_phone}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "");
                setForm(s => ({ ...s, mother_phone: v }));
              }}
            />
            <div className="invalid-feedback">{errors.mother_phone}</div>

            <label>อาชีพ <span className="text-danger">*</span></label>
            <input className={`form-control ${errors.mother_job ? "is-invalid" : ""}`} name="mother_job" value={form.mother_job} onChange={onChange} placeholder="อาชีพ" />
            <div className="invalid-feedback">{errors.mother_job}</div>

            <label className="form-label">รายได้ต่อเดือน<span className="text-danger">*</span></label>
            <input className={`form-control ${errors.mother_income ? "is-invalid" : ""}`} name="mother_income" value={form.mother_income} onChange={onChange} placeholder="รายได้ต่อเดือน" />
            <div className="invalid-feedback">{errors.mother_income}</div>
          </div>
        </div>


        {/* ================= บิดา ================= */}
        <div className="card mb-3">
          <div className="card-body">
            <h5>ข้อมูลบิดา</h5>
            {/* คำนำหน้าพ่อ */}
            <label>คำนำหน้า<span className="text-danger">*</span></label>
            <select
              className="form-select mb-2"
              name="father_prefix"
              value={form.father_prefix}
              onChange={onChange}
            >
              <option value="">คำนำหน้า</option>
              <option value="นาย">นาย</option>
            </select>
            <div className="invalid-feedback">{errors.father_prefix}</div>

            <label>ชื่อ <span className="text-danger">*</span></label>
            <input className={`form-control ${errors.father_firstname ? "is-invalid" : ""}`} name="father_firstname" value={form.father_firstname} onChange={onChange} placeholder="ชื่อพ่อ" />
            <div className="invalid-feedback">{errors.father_firstname}</div>

            <label>นามสกุล<span className="text-danger">*</span></label>
            <input className={`form-control ${errors.father_lastname ? "is-invalid" : ""}`} name="father_lastname" value={form.father_lastname} onChange={onChange} placeholder="นามสกุลพ่อ" />
            <div className="invalid-feedback">{errors.father_lastname}</div>

            <label>เลขบัตรประชาชน <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_idcard ? "is-invalid" : ""}`}  maxLength={13} name="father_idcard" value={form.father_idcard} onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "");
              setForm(s => ({ ...s, father_idcard: v }));}} placeholder="เลขบัตรประชาชน" />
            <div className="invalid-feedback">{errors.father_idcard}</div>
            
            <label>วันเดือนปีเกิด <span className="text-danger">*</span></label>
            <input type="date" className="form-control mb-2" name="father_birthdate" value={form.father_birthdate} onChange={onChange} />
            <div className="invalid-feedback">{errors.father_birthdate}</div>

            <label>เชื้อชาติ <span className="text-danger">*</span></label>
            <input
              className={`form-control mb-2 ${errors.father_ethnicity ? "is-invalid" : ""}`}
              name="father_ethnicity"
              value={form.father_ethnicity}
              onChange={onChange}
              placeholder="เชื้อชาติ"
            />
            <div className="invalid-feedback">{errors.father_ethnicity}</div>

            <label>สัญชาติ <span className="text-danger">*</span></label>
            <input
              className={`form-control mb-2 ${errors.father_nationality ? "is-invalid" : ""}`}
              name="father_nationality"
              value={form.father_nationality}
              onChange={onChange}
              placeholder="สัญชาติ"
            />
            <div className="invalid-feedback">{errors.father_nationality}</div>


            <label>ศาสนา <span className="text-danger">*</span></label>
            <input
              className={`form-control mb-2 ${errors.father_religion ? "is-invalid" : ""}`}
              name="father_religion"
              value={form.father_religion}
              onChange={onChange}
              placeholder="ศาสนา"
            />
            <div className="invalid-feedback">{errors.father_religion}</div>

            <label>หมู่เลือด <span className="text-danger">*</span></label>
            <select
              className={`form-select mb-2 ${errors.father_blood ? "is-invalid" : ""}`}
              name="father_blood"
              value={form.father_blood}
              onChange={onChange}
            >
              <option value="">หมู่เลือด</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="AB">AB</option>
              <option value="O">O</option>
            </select>
            <div className="invalid-feedback">{errors.father_blood}</div>


            <h6 className="mt-3">ที่อยู่ตามทะเบียนบ้าน (บิดา)<span className="text-danger">*</span></h6>
            <label className="form-label">บ้านเลขที่<span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_reg_house_no ? "is-invalid" : ""}`} name="father_reg_house_no" value={form.father_reg_house_no} onChange={onChange} placeholder="บ้านเลขที่ *" />
            <div className="invalid-feedback">{errors.father_reg_house_no}</div>

            <label className="form-label">หมู่<span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_reg_moo ? "is-invalid" : ""}`} name="father_reg_moo" value={form.father_reg_moo} onChange={onChange} placeholder="หมู่ *" />
            <div className="invalid-feedback">{errors.father_reg_moo}</div>

            <label className="form-label">ตำบล<span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_reg_tambon ? "is-invalid" : ""}`} name="father_reg_tambon" value={form.father_reg_tambon} onChange={onChange} placeholder="ตำบล *" />
            <div className="invalid-feedback">{errors.father_reg_tambon}</div>

            <label className="form-label">อำเภอ<span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_reg_amphur ? "is-invalid" : ""}`} name="father_reg_amphur" value={form.father_reg_amphur} onChange={onChange} placeholder="อำเภอ *" />
            <div className="invalid-feedback">{errors.father_reg_amphur}</div>

            <label className="form-label">จังหวัด<span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_reg_province ? "is-invalid" : ""}`} name="father_reg_province" value={form.father_reg_province} onChange={onChange} placeholder="จังหวัด *" />
            <div className="invalid-feedback">{errors.father_reg_province}</div>

            <div className="form-check mb-2">
              <input className="form-check-input" type="checkbox" onChange={(e) => e.target.checked && setForm(s => ({
                ...s,
                father_curr_house_no: s.father_reg_house_no,
                father_curr_moo: s.father_reg_moo,
                father_curr_tambon: s.father_reg_tambon,
                father_curr_amphur: s.father_reg_amphur,
                father_curr_province: s.father_reg_province
              }))} />
              <label className="form-check-label">ที่อยู่ปัจจุบันเหมือนทะเบียนบ้าน</label>
            </div>
            <h6 className="mt-3">ที่อยู่ปัจจุบัน (บิดา)</h6>
            <label className="form-label">บ้านเลขที่</label>
            <input className="form-control mb-2" name="father_curr_house_no" value={form.father_curr_house_no} onChange={onChange} placeholder="บ้านเลขที่" />
            <label className="form-label">หมู่</label>
            <input className="form-control mb-2" name="father_curr_moo" value={form.father_curr_moo} onChange={onChange} placeholder="หมู่" />
            <label className="form-label">ตำบล</label>
            <input className="form-control mb-2" name="father_curr_tambon" value={form.father_curr_tambon} onChange={onChange} placeholder="ตำบล" />
            <label className="form-label">อำเภอ</label>
            <input className="form-control mb-2" name="father_curr_amphur" value={form.father_curr_amphur} onChange={onChange} placeholder="อำเภอ" />
            <label className="form-label">จังหวัด</label>
            <input className="form-control mb-2" name="father_curr_province" value={form.father_curr_province} onChange={onChange} placeholder="จังหวัด" />

              <label>เบอร์โทรศัพท์ <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_phone ? "is-invalid" : ""}`} name="father_phone" maxLength={10} value={form.father_phone} onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            setForm(s => ({ ...s, father_phone: v })); }} placeholder="โทรศัพท์" />
            <div className="invalid-feedback">{errors.father_phone}</div>

            <label>อาชีพ <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.father_job ? "is-invalid" : ""}`} name="father_job" value={form.father_job} onChange={onChange} placeholder="อาชีพ" />
            <div className="invalid-feedback">{errors.father_job}</div>

            <label className="form-label">รายได้ต่อเดือน<span className="text-danger">*</span></label>
            <input className={`form-control ${errors.father_income ? "is-invalid" : ""}`} name="father_income" value={form.father_income} onChange={onChange} placeholder="รายได้ต่อเดือน" />
            <div className="invalid-feedback">{errors.father_income}</div>
          </div>
        </div>

        {/* ================= ผู้ดูแล / ผู้ปกครอง ================= */}
        <div className="card mb-3">
          <div className="card-body">
            <h5>ปัจจุบันเด็กอยู่ในความดูแลอุปการะรับผิดชอบของ<span className="text-danger">*</span></h5>

            {/* ผู้ดูแลเป็นใคร */}
            <select
              className={`form-select mb-2 ${errors.care_responsible ? "is-invalid" : ""}`}
              name="care_responsible"
              value={form.care_responsible}
              onChange={(e) => {
                const value = e.target.value;

                setForm((s) => ({
                  ...s,
                  care_responsible: value,

                  // ถ้าไม่ใช่ ญาติ / อื่น ๆ → ล้างข้อมูลผู้อุปการะ
                  ...(value !== "ญาติ" && value !== "อื่น ๆ"
                    ? {
                      caregiver_prefix: "",
                      caregiver_firstname: "",
                      caregiver_lastname: "",
                      caregiver_job: "",
                      caregiver_income: "",
                      caregiver_phone: ""
                    }
                    : {})
                }));
              }}
            >
              <option value="">-- เลือก --</option>
              <option value="บิดา">บิดา</option>
              <option value="มารดา">มารดา</option>
              <option value="บิดาและมารดา">บิดาและมารดา</option>
              <option value="ญาติ">ญาติ</option>
            </select>
            <div className="invalid-feedback">{errors.care_responsible}</div>


            {/* ข้อมูลผู้อุปการะ */}
            <select
              className="form-select mb-2"
              name="caregiver_prefix"
              value={form.caregiver_prefix}
              onChange={onChange}
              disabled={!needCaregiver}
            >
              <option value="">คำนำหน้า</option>
              <option value="นาย">นาย</option>
              <option value="นาง">นาง</option>
              <option value="นางสาว">นางสาว</option>
            </select>
            

            {/* ชื่อ */}
            <label className="form-label">ชื่อผู้อุปการะ</label>
            <input
              className="form-control mb-2"
              name="caregiver_firstname"
              value={form.caregiver_firstname}
              onChange={onChange}
              placeholder="ชื่อผู้อุปการะ"
              disabled={!needCaregiver}
            />

            {/* นามสกุล */}
            <label className="form-label">นามสกุลผู้อุปการะ</label>
            <input
              className="form-control mb-2"
              name="caregiver_lastname"
              value={form.caregiver_lastname}
              onChange={onChange}
              placeholder="นามสกุลผู้อุปการะ"
              disabled={!needCaregiver}
            />

            {/* อาชีพ */}
            <label className="form-label">อาชีพผู้อุปการะ</label>
            <input
              className="form-control mb-2"
              name="caregiver_job"
              value={form.caregiver_job}
              onChange={onChange}
              placeholder="อาชีพผู้อุปการะ"
              disabled={!needCaregiver}
            />

            {/* รายได้ */}
            <label className="form-label">รายได้ผู้อุปการะต่อเดือน</label>
            <input
              className="form-control mb-2"
              name="caregiver_income"
              value={form.caregiver_income}
              onChange={onChange}
              placeholder="รายได้ต่อเดือน"
              disabled={!needCaregiver}
            />

            {/* โทรศัพท์ */}
            <label className="form-label">เบอร์โทรศัพท์ผู้อุปการะ</label>
            <input
              className="form-control"
              name="caregiver_phone"
              value={form.caregiver_phone}
              onChange={onChange}
              placeholder="หมายเลขโทรศัพท์"
              disabled={!needCaregiver}
            />
          </div>
        </div>


        {/* ================= ผู้รับส่ง ================= */}
        <div className="card mb-3">
          <div className="card-body">
            <h5>ผู้รับส่งเด็ก</h5>
            <label>คำนำหน้า<span className="text-danger">*</span></label>
            <select
              className={`form-select mb-2 ${errors.sender_prefix ? "is-invalid" : ""}`}
              name="sender_prefix"
              value={form.sender_prefix}
              onChange={onChange}
            >
              <option value="">คำนำหน้า</option>
              <option value="นาย">นาย</option>
              <option value="นาง">นาง</option>
              <option value="นางสาว">นางสาว</option>
            </select>
            <div className="invalid-feedback">{errors.sender_prefix}</div>

            <label>ชื่อ <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.sender_firstname ? "is-invalid" : ""}`} name="sender_firstname" value={form.sender_firstname} onChange={onChange} placeholder="ชื่อ" />
            <div className="invalid-feedback">{errors.sender_firstname}</div>

            <label>นามสกุล <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.sender_lastname ? "is-invalid" : ""}`} name="sender_lastname" value={form.sender_lastname} onChange={onChange} placeholder="นามสกุล" />
            <div className="invalid-feedback">{errors.sender_lastname}</div>

            <label>ความสัมพันธ์ <span className="text-danger">*</span></label>
            <input className={`form-control mb-2 ${errors.sender_relation ? "is-invalid" : ""}`} name="sender_relation" value={form.sender_relation} onChange={onChange} placeholder="ความสัมพันธ์" />
            <div className="invalid-feedback">{errors.sender_relation}</div>

            <label>เบอร์โทรศัพท์ <span className="text-danger">*</span></label>
            <input className={`form-control ${errors.sender_phone ? "is-invalid" : ""}`} name="sender_phone"maxLength={10} value={form.sender_phone} onChange={onChange} placeholder="โทรศัพท์" />
            <div className="invalid-feedback">{errors.sender_phone}</div>
          </div>
        </div>


        {/* ================= เอกสารแนบ ================= */}
        <div className="card mb-3">
          <div className="card-body">
            <h5>เอกสารประกอบการสมัคร</h5>

            <label>สำเนาสูติบัตรเด็ก <span className="text-danger">*</span></label>
            <input type="file" className={`form-control mb-2 ${errors.child_birth_certificate ? "is-invalid" : ""}`} name="child_birth_certificate" onChange={(e) =>
          setFiles(s => ({ ...s, child_birth_certificate: e.target.files[0] }))
        } />
            <div className="invalid-feedback">{errors.child_birth_certificate}</div>

            <label className="form-label">สำเนาทะเบียนบ้านเด็ก<span className="text-danger">*</span></label>
            <input type="file" className={`form-control mb-2 ${errors.child_house_reg ? "is-invalid" : ""}`} name="child_house_reg" onChange={(e) =>
          setFiles(s => ({ ...s, child_house_reg: e.target.files[0] }))
        } />
            <div className="invalid-feedback">{errors.child_house_reg}</div>

            <label className="form-label">สำเนาบัตรประชาชนบิดา<span className="text-danger">*</span></label>
            <input type="file" className={`form-control mb-2 ${errors.father_idcard_file ? "is-invalid" : ""}`} name="father_idcard_file" onChange={(e) =>
          setFiles(s => ({ ...s, father_idcard_file: e.target.files[0] }))
        } />
            <div className="invalid-feedback">{errors.father_idcard_file}</div>

            <label className="form-label">สำเนาทะเบียนบ้านบิดา<span className="text-danger">*</span></label>
            <input type="file" className={`form-control mb-2 ${errors.father_house_reg ? "is-invalid" : ""}`} name="father_house_reg" onChange={(e) =>
          setFiles(s => ({ ...s, father_house_reg: e.target.files[0] }))
        } />
            <div className="invalid-feedback">{errors.father_house_reg}</div>

            <label className="form-label">สำเนาบัตรประชาชนมารดา<span className="text-danger">*</span></label>
            <input type="file" className={`form-control mb-2 ${errors.mother_idcard_file ? "is-invalid" : ""}`} name="mother_idcard_file" onChange={(e) =>
          setFiles(s => ({ ...s, mother_idcard_file: e.target.files[0] }))
        } />
            <div className="invalid-feedback">{errors.mother_idcard_file}</div>

            <label className="form-label">สำเนาทะเบียนบ้านมารดา<span className="text-danger">*</span></label>
            <input type="file" className={`form-control mb-2 ${errors.mother_house_reg ? "is-invalid" : ""}`} name="mother_house_reg" onChange={(e) =>
          setFiles(s => ({ ...s, mother_house_reg: e.target.files[0] }))
        } />
            <div className="invalid-feedback">{errors.mother_house_reg}</div>
            <div className="text-muted small"> รองรับเฉพาะไฟล์ PDF / JPG / PNG ขนาดไม่เกิน 10MB</div>
          </div>
        </div>
        <div className="d-flex justify-content-center mb-5">
          <button type="button" className="btn btn-success btn-lg" onClick={handleSubmit}>สมัครเรียน</button>
        </div>

      </form>
    </div>
  );
}
