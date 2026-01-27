import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DevelopmentGenderPie({ room }) {
  if (!room) return null;

  return (
    <div className="card shadow-sm p-3">
      <h6 className="fw-bold mb-3">
        สัดส่วนเพศ (ห้อง {room.classroom_name})
      </h6>

      <Pie
        data={{
          labels: ["เด็กชาย", "เด็กหญิง"],
          datasets: [
            {
              data: [room.male, room.female],
              backgroundColor: ["#36A2EB", "#FF6384"],
            },
          ],
        }}
        options={{
          plugins: {
            legend: { position: "bottom" },
          },
        }}
      />
    </div>
  );
}
