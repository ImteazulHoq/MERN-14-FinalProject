import { Aperture } from "lucide-react";
import { Outlet } from "react-router";
import NavLink from "../components/navigation/NavLink";

const HomeLayout = () => (
  <div className="app-shell">
    <aside className="sidebar"><div className="sidebar-brand brand"><Aperture size={25} strokeWidth={2.2} /><span>instagram<span className="brand-dot">.</span></span></div><NavLink /></aside>
    <main className="app-main"><Outlet /></main>
  </div>
);
export default HomeLayout;
