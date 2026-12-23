
import {
  Brain,
  AlertTriangle,
  TrendingUp,
  Clock,
  ArrowRight,
} from "lucide-react";

const insights = [
  {
    icon: AlertTriangle,
    title: "High Congestion Detected",
    description:
      "Demo insight: Traffic speed is decreasing in a monitored road segment.",
    time: "Demo observation",
    color: "orange",
  },
  {
    icon: TrendingUp,
    title: "Traffic Flow Improving",
    description:
      "Demo insight: Average traffic speed is showing an upward trend.",
    time: "Demo observation",
    color: "green",
  },
  {
    icon: Clock,
    title: "Peak Hour Alert",
    description:
      "Historical demo pattern suggests increased congestion during peak hours.",
    time: "Demo observation",
    color: "cyan",
  },
];

export default function AIInsights() {
  return (
    <div className="insights-card">
      <div className="insights-header">
        <div className="insights-title">
          <div className="brain-icon">
            <Brain size={21} />
          </div>

          <div>
            <h3>AI Traffic Insights</h3>
            <p>Traffic intelligence overview</p>
          </div>
        </div>

        <span className="ai-badge">DEMO</span>
      </div>

      <div className="insights-list">
        {insights.map((insight, index) => {
          const Icon = insight.icon;

          return (
            <div className="insight-item" key={index}>
              <div className={`insight-icon ${insight.color}`}>
                <Icon size={19} />
              </div>

              <div className="insight-content">
                <h4>{insight.title}</h4>
                <p>{insight.description}</p>
                <span>{insight.time}</span>
              </div>

              <ArrowRight size={17} className="insight-arrow" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
