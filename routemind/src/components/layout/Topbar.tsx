
import { Menu, CalendarDays, Activity } from "lucide-react";

interface TopbarProps {
  pageTitle: string;
  onMenuClick: () => void;
}

export default function Topbar({
  pageTitle,
  onMenuClick,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div>
          <p className="topbar-label">WORKSPACE / ROUTEMIND</p>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-date">
          <CalendarDays size={17} />
          <span>{new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}</span>
        </div>

        <div className="topbar-profile">
          <div className="profile-icon">
            <Activity size={20} />
          </div>
          <div className="profile-info">
            <strong>RouteMind</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}
