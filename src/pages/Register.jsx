import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Register() {
  const navigate = useNavigate();

  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const [form, setForm] = useState({
    center_id: "",
    email: "",
    username: "",
    password: ""
  });

  useEffect(() => {
    API.get("/centers")
      .then(res => setCenters(res.data))
      .catch(() =>
        setMsg({ type: "danger", text: "โหลดข้อมูลศูนย์ไม่สำเร็จ" })
      );
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setForm(s => ({ ...s, [name]: value }));
  }

  function validate() {
    if (!form.center_id) return "กรุณาเลือกศูนย์เด็กเล็ก";
    if (!form.email) return "กรุณากรอกอีเมล";
    if (!form.username || form.username.length < 3)
      return "Username อย่างน้อย 3 ตัวอักษร";
    if (!form.password || form.password.length < 4)
      return "Password อย่างน้อย 4 ตัวอักษร";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(null);

    const err = validate();
    if (err) {
      setMsg({ type: "danger", text: err });
      return;
    }

    setLoading(true);
    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setMsg({
        type: "danger",
        text:
          err.response?.data?.error ||
          "สมัครสมาชิกไม่สำเร็จ"
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container my-4" style={{ maxWidth: 480 }}>
      <h2 className="mb-3">สมัครสมาชิก</h2>

      {msg && (
        <div className={`alert alert-${msg.type}`}>{msg.text}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">ศูนย์เด็กเล็ก</label>
          <select
            name="center_id"
            className="form-select"
            value={form.center_id}
            onChange={onChange}
            required
          >
            <option value="">-- เลือกศูนย์ --</option>
            {centers.map(c => (
              <option key={c.center_id} value={c.center_id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">อีเมล</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={onChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            name="username"
            className="form-control"
            value={form.username}
            onChange={onChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={onChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          สมัครสมาชิก
        </button>
      </form>
    </div>
  );
}
