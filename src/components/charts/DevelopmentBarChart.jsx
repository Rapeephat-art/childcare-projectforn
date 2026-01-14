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

function getBarColor(level) {
  if (level === "สมวัย") return "#16a34a";               // เขียว
  if (level === "ควรส่งเสริมเพิ่มเติม") return "#facc15"; // เหลือง
  return "#dc2626";                                      // แดง
}

/* ===== Label บนแท่ง (เขียนเอง) ===== */
function CustomBarLabel(props) {
  const { x, y, width, value, payload } = props;

  if (!payload) return null;

  return (
    <text
      x={x + width / 2}
      y={y - 8}
      fill="#374151"
      textAnchor="middle"
      fontSize={12}
      fontWeight="bold"
    >
      เด็ก {payload.children} คน / รวม {payload.total} ข้อ
    </text>
  );
}

export default function DevelopmentBarChart({ data }) {
  const chartData = data.map(d => ({
    classroom_name: d.classroom_name,
    avg_good: Number(d.avg_good || 0),
    children: d.children_count || 0,
    total: d.total_good_sum || 0,
    level: d.result_level,
    fill: getBarColor(d.result_level),
  }));

  return (
    <div className="card shadow-sm rounded-4 p-3">
      <h5 className="mb-3 fw-bold">
        สรุปผลพัฒนาการเด็กแยกตามห้อง
      </h5>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="classroom_name" />
          <YAxis domain={[0, 20]} />

          <Tooltip
            formatter={(value, name, props) => [
              `เฉลี่ย ${value.toFixed(1)} ข้อ`,
              props.payload.level,
            ]}
            labelFormatter={(label) => `ห้อง: ${label}`}
          />

          <Bar
            dataKey="avg_good"
            label={<CustomBarLabel />}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-3 text-muted small">
        สีเขียว = สมวัย | สีเหลือง = ควรส่งเสริมเพิ่มเติม | สีแดง = ควรปรึกษาครู
      </div>
    </div>
  );
}
