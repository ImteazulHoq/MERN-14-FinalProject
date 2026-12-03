import { NavLink } from "react-router";

const UserChat = ({ elem }) => <NavLink to={`/home/messages/chat/${elem._id}/${encodeURIComponent(elem.fullName)}`} className={({ isActive }) => `chat-person${isActive ? " active" : ""}`}><span className="avatar">{(elem.fullName || elem.username || "U").charAt(0).toUpperCase()}</span><span className="chat-person-info"><strong>{elem.fullName}</strong><span>@{elem.username}</span></span></NavLink>;
export default UserChat;
