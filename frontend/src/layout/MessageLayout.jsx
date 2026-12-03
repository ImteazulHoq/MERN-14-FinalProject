import { useEffect, useState } from "react";
import { MessageCircle, UsersRound } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router";
import { axiosIntance } from "../config/axiosInstance";
import UserChat from "../components/usersComponents/UserChat";

const MessageLayout = () => {
  const [followings, setFollowings] = useState([]);
  const [status, setStatus] = useState("loading");
  const location = useLocation();
  useEffect(() => { let active = true; axiosIntance.get("/chats/all-followings").then(({ data }) => { if (active) { setFollowings(data.allFollowing.following); setStatus("ready"); } }).catch((error) => { if (active) setStatus(error.response?.status === 400 ? "empty" : "error"); }); return () => { active = false; }; }, []);
  return <div className={`messages-layout${location.pathname !== "/home/messages" ? " has-chat" : ""}`}><aside className="conversations"><div className="conversations-heading"><span className="eyebrow">YOUR CONVERSATIONS</span><h1>Messages<span className="hello-dot">.</span></h1><p>Good conversations start here.</p></div><div className="conversation-label">FOLLOWING <span>{followings.length}</span></div><div className="conversation-list">{status === "loading" ? <p className="muted-text">Loading conversations...</p> : status === "error" ? <p className="muted-text">Couldn&apos;t load conversations. Please try again.</p> : followings.length ? followings.map((person) => <UserChat key={person._id} elem={person} />) : <div className="conversation-empty"><UsersRound size={22} /><p>Follow someone to start a conversation.</p><Link to="/home">Find people</Link></div>}</div></aside><section className="conversation-content">{location.pathname === "/home/messages" ? <div className="chat-empty"><div className="section-icon"><MessageCircle size={28} /></div><h2>Your messages</h2><p>Choose someone from your following list and say hello.</p></div> : <Outlet />}</section></div>;
};
export default MessageLayout;
