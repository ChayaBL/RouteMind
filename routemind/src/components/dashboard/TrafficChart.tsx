
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const trafficData = [
  { time: "8 AM", actual: 48, predicted: 46 },
  { time: "9 AM", actual: 35, predicted: 37 },
  { time: "10 AM", actual: 42, predicted: 40 },
  { time: "11 AM", actual: 55, predicted: 52 },
  { time: "12 PM", actual: 60, predicted: 58 },
  { time: "1 PM", actual: 52, predicted: 54 },
  { time: "2 PM", actual: 45, predicted: 47 },
  { time: "3 PM", actual: 38, predicted: 40 },
];

export default function TrafficChart() {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3>Traffic Speed Analysis</h3>
          <p>Actual vs predicted average speed</p>
        </div>

        <span className="chart-badge">DEMO DATA</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trafficData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#263445"
            />

            <XAxis
              dataKey="time"
              stroke="#8291a5"
              tick={{ fontSize: 12 }}
            />

            <YAxis
              stroke="#8291a5"
              tick={{ fontSize: 12 }}
              unit=" km/h"
            />

            <Tooltip
              contentStyle={{
                background: "#111c2b",
                border: "1px solid #263445",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="actual"
              name="Actual Speed"
              stroke="#22d3ee"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="predicted"
              name="Predicted Speed"
              stroke="#4ade80"
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
