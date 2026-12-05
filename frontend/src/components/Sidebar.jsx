import { NavLink } from 'react-router-dom';

import {
  LayoutDashboard,
  FileText,
  Target,
  BriefcaseBusiness,
  WandSparkles,
  Settings,
  Sparkles
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-icon">
          <Sparkles size={24} />
        </div>
        <h2>CareerAI</h2>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="sidebar-nav">

        <NavLink to="/" end className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/resume-analysis" className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }>
          <FileText size={20} />
          <span>Resume Analysis</span>
        </NavLink>

        <NavLink to="/skill-gap" className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }>
          <Target size={20} />
          <span>Skill Gap Analysis</span>
        </NavLink>

        <NavLink to="/job-matching" className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }>
          <BriefcaseBusiness size={20} />
          <span>Job Matching</span>
        </NavLink>

        <NavLink to="/resume-improvement" className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }>
          <WandSparkles size={20} />
          <span>Resume Improvement</span>
        </NavLink>

      </nav>

      <div className="sidebar-bottom">

        <NavLink to="/settings" className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

      </div>

    </aside>
  );
}

export default Sidebar;