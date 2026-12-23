
import {
  Activity,
  LayoutDashboard,
  Map,
  Brain,
  Route,
  BarChart3,
  Settings,
  X,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Traffic Map", icon: Map },
  { name: "Predictions", icon: Brain },
  { name: "Route Planner", icon: Route },
  { name: "Analytics", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

export default function Sidebar({
  activePage,
  onNavigate,
  mobileOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Activity size={25} />
          </div>

          <div>
            <h2>RouteMind</h2>
            <span>TRAFFIC INTELLIGENCE</span>
          </div>

          <button className="mobile-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  onNavigate(item.name);
                  onClose();
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="status-dot" />
          <span>System ready</span>
          <span className="version">v1.0</span>
        </div>
      </aside>
    </>
  );
}
