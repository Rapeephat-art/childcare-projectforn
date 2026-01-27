import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function ChildrenCountChart({ data }) {
  // กันกรณี data ยังไม่มา
  if (!data) {
    return (
      <div className="card shadow-sm rounded-4 p-4">
        <h5 className="fw-bold mb-3">สรุปจำนวนเด็ก</h5>
        <div className="text-muted">กำลังโหลดข้อมูล...</div>
      </div>
    );
  }

  const { total, boys, girls } = data;

  const chartData = [
    {
      name: "เด็กทั้งหมด",
      value: total,
      color: "#2563eb", // น้ำเงิน
    },
    {
      name: "เด็กชาย",
      value: boys,
      color: "#0ea5e9", // ฟ้า
    },
    {
      name: "เด็กหญิง",
      value: girls,
      color: "#ec4899", // ชมพู
    },
  ];

  return (
    <div className="card shadow-sm rounded-4 p-4 h-100">
      <h5 className="fw-bold mb-3">สรุปจำนวนเด็ก</h5>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip
            formatter={(value) => [`${value} คน`, "จำนวน"]}
          />

          <Bar dataKey="value">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-3 text-muted small">
        สีน้ำเงิน = จำนวนเด็กทั้งหมด | สีฟ้า = เด็กชาย | สีชมพู = เด็กหญิง
      </div>
    </div>
  );
}
