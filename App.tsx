
import React from 'react';
import { HashRouter, Routes, Route, Outlet, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Statistics from './pages/Statistics';
import Schedule from './pages/Schedule';
import TeamManagement from './pages/TeamManagement';
import UserManagement from './pages/UserManagement';
import LiveGame from './pages/LiveGame';

interface NavLinkProps {
  to: string;
  icon: string;
  label: string;
  isFillIcon?: boolean;
}

const navLinks: NavLinkProps[] = [
  { to: "/", icon: "dashboard", label: "Dashboard" },
  { to: "/statistics", icon: "bar_chart", label: "Statistics", isFillIcon: true },
  { to: "/teams", icon: "groups", label: "Teams" },
  { to: "/schedule", icon: "calendar_month", label: "Schedule" },
  { to: "/live-game", icon: "sports_basketball", label: "Live Game" },
  { to: "/users", icon: "manage_accounts", label: "User Management", isFillIcon: true },
];

const SideNavLink: React.FC<NavLinkProps> = ({ to, icon, label, isFillIcon }) => (
  <NavLink
    to={to}
    end
    className={({ isActive }) =>
      `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
        isActive
          ? 'bg-primary text-white'
          : 'text-text-secondary hover:bg-surface-accent hover:text-white'
      }`
    }
  >
    <span className={`material-symbols-outlined ${isFillIcon ? 'fill' : ''}`}>{icon}</span>
    <p className="text-sm font-medium leading-normal">{label}</p>
  </NavLink>
);

const AppLayout: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full">
      <aside className="sticky top-0 h-screen flex flex-col justify-between bg-surface-dark p-4 w-64 shrink-0 border-r border-border-color/50">
        <div>
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="size-8 text-primary">
              <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.92 14.24-3.53-3.53 1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.65 5.65z"></path></svg>
            </div>
            <h2 className="text-white text-lg font-bold">ClubStats Pro</h2>
          </div>
          <nav className="flex flex-col gap-2 mt-8">
            {navLinks.map((link) => (
              <SideNavLink key={link.to} {...link} />
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-1">
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary hover:bg-surface-accent hover:text-white" href="#">
            <span className="material-symbols-outlined">settings</span>
            <p className="text-sm font-medium">Settings</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary hover:bg-surface-accent hover:text-white" href="#">
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium">Log out</p>
          </a>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/teams" element={<TeamManagement />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/live-game" element={<LiveGame />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
