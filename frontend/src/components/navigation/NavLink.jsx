import { Compass, Home, LogOut, MessageCircle } from "lucide-react";
import { NavLink as RouterNavLink } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logoutUserApi } from "../../features/actions/AuthActions";

const navLinks = [
  { label: "Home", icon: Home, to: "/home", end: true },
  { label: "Explore", icon: Compass, to: "/home/explore" },
  { label: "Messages", icon: MessageCircle, to: "/home/messages" },
];
const NavLink = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  return <nav className="nav" aria-label="Main navigation"><div className="nav-label">YOUR SPACE</div><div className="nav-links">{navLinks.map(({ label, icon: Icon, to, end }) => <RouterNavLink key={label} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}><Icon size={21} strokeWidth={1.8} /><span>{label}</span></RouterNavLink>)}</div><div className="nav-bottom"><div className="nav-user"><span className="avatar avatar-small">{(user?.fullName || user?.username || "U").charAt(0).toUpperCase()}</span><div><strong>{user?.fullName || user?.username}</strong><span>@{user?.username}</span></div></div><button className="logout-button" onClick={() => dispatch(logoutUserApi())}><LogOut size={19} /><span>Log out</span></button></div></nav>;
};
export default NavLink;
