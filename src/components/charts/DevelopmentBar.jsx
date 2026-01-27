// ChildrenDevelopmentBar.jsx
export default function ChildrenDevelopmentBar({ data }) {
  const get = (k) => data.find(d => d.result_level === k)?.total || 0;

  const items = [
    { label: "สมวัย", value: get("สมวัย"), color: "success" },
    { label: "ควรส่งเสริม", value: get("ควรส่งเสริมเพิ่มเติม"), color: "warning" },
    { label: "ควรปรึกษา", value: get("ควรปรึกษาครูหรือผู้เชี่ยวชาญ"), color: "danger" },
  ];

  const max = Math.max(...items.map(i => i.value), 1);

  return (
    <div className="card p-3">
      <h6 className="fw-bold mb-3">ภาพรวมพัฒนาการ</h6>
      {items.map(i => (
        <div key={i.label} className="mb-2">
          <div className="d-flex justify-content-between">
            <span>{i.label}</span>
            <span>{i.value}</span>
          </div>
          <div className="progress">
            <div
              className={`progress-bar bg-${i.color}`}
              style={{ width: `${(i.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
