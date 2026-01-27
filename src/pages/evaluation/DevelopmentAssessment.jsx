import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/api";

export default function DevelopmentAssessment() {
  const { childId } = useParams();
  const [items, setItems] = useState([]);
  const [answers, setAnswers] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadItems();
  }, []);

  async function loadItems() {
    const res = await API.get("/development/items");
    setItems(res.data || []);
  }

  function setLevel(itemId, level) {
    if (saved) return;
    setAnswers(prev => ({ ...prev, [itemId]: level }));
  }

  async function submit() {
    const payload = {
      child_id: Number(childId),
      results: items.map(i => ({
        item_id: i.item_id,
        level_id: answers[i.item_id] || 1
      }))
    };

    setSaving(true);
    try {
      await API.post("/development", payload);
      setSaved(true);
      alert("บันทึกผลการประเมินเรียบร้อย");
    } catch (err) {
      console.error(err);
      alert("บันทึกไม่สำเร็จ");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container my-4">
      <h4 className="mb-3 text-center">แบบประเมินพัฒนาการเด็ก</h4>

      <table className="table table-bordered align-middle">
        <thead className="table-light text-center">
          <tr>
            <th>ลำดับ</th>
            <th>รายการประเมิน</th>
            <th>ทำได้สม่ำเสมอ</th>
            <th>ทำได้บางครั้ง</th>
            <th>ยังทำไม่ได้</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it, idx) => (
            <tr key={it.item_id}>
              <td className="text-center">{idx + 1}</td>
              <td>{it.description}</td>

              {[3, 2, 1].map(lv => (
                <td className="text-center" key={lv}>
                  <input
                    type="radio"
                    disabled={saved}
                    name={`item-${it.item_id}`}
                    checked={answers[it.item_id] === lv}
                    onChange={() => setLevel(it.item_id, lv)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {!saved && (
        <div className="text-end">
          <button
            className="btn btn-primary"
            onClick={submit}
            disabled={saving}
          >
            {saving ? "กำลังบันทึก..." : "บันทึกผลการประเมิน"}
          </button>
        </div>
      )}
    </div>
  );
}
