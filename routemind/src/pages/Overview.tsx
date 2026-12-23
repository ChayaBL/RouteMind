
import {
  Activity,
  Gauge,
  AlertTriangle,
  Brain,
} from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import TrafficChart from "../components/dashboard/TrafficChart";
import AIInsights from "../components/dashboard/AIInsights";

export default function Overview() {
  return (
    <div className="overview-page">

      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <h2>Traffic Overview</h2>
          <p>
            Monitor traffic conditions and predictive insights.
          </p>
        </div>

        <span className="demo-label">
          DEMONSTRATION DATA
        </span>
      </div>

      {/* Statistics */}
      <div className="stats-grid">

        <StatCard
          title="Monitored Segments"
          value="207"
          change="Demo"
          description="Illustrative sensors"
          icon={Activity}
        />

        <StatCard
          title="Average Speed"
          value="42.8 km/h"
          change="Demo"
          description="Illustrative value"
          icon={Gauge}
        />

        <StatCard
          title="High Congestion"
          value="18"
          change="Demo"
          description="Illustrative segments"
          icon={AlertTriangle}
          positive={false}
        />

        <StatCard
          title="Prediction Accuracy"
          value="94.2%"
          change="Demo"
          description="Not validated"
          icon={Brain}
        />

      </div>

      {/* Charts and Insights */}
      <div className="dashboard-grid">
        <TrafficChart />
        <AIInsights />
      </div>

    </div>
  );
}
