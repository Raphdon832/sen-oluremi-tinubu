import { useLocation, useNavigate } from "react-router-dom";
import { createElement } from "react";
import { LayoutDashboard, Route, Star, BarChart3, UserRound } from "lucide-react";

const items = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/projects", icon: Route, label: "Projects" },
  { path: "/achievements", icon: Star, label: "Achievements" },
  { path: "/impact", icon: BarChart3, label: "Impact" },
  { path: "/about", icon: UserRound, label: "About" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  return <nav className="hamzat-bottom-nav">{items.map(({ path, icon: Icon, label }) => {
    const active = location.pathname === path;
    return <button key={label} className={active ? "active" : ""} onClick={() => navigate(path)}>{createElement(Icon)}<span>{label}</span></button>;
  })}</nav>;
}
