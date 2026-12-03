import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import FollowCard from "../components/usersComponents/FollowCard";
import { axiosIntance } from "../config/axiosInstance";

const HomePage = () => {
  const user = useSelector((state) => state.auth.user);
  const [allUsers, setAllUsers] = useState([]);
  const [status, setStatus] = useState("loading");
  useEffect(() => { let active = true; axiosIntance.get("/users").then(({ data }) => { if (active) { setAllUsers(data.allUsers || []); setStatus("ready"); } }).catch(() => { if (active) setStatus("error"); }); return () => { active = false; }; }, []);
  return <div className="home-page"><header className="page-header"><div><span className="eyebrow">YOUR CORNER OF THE INTERNET</span><h1>Hey, {user?.fullName?.split(" ")[0] || user?.username} <span className="hello-dot">.</span></h1><p>Here&apos;s a little space to stay connected.</p></div><div className="header-avatar avatar">{(user?.fullName || user?.username || "U").charAt(0).toUpperCase()}</div></header>
    <div className="home-grid"><div className="home-primary"><section className="welcome-card"><div className="welcome-copy"><span className="welcome-label"><Sparkles size={15} /> GOOD TO HAVE YOU HERE</span><h2>Stay close to<br />your people.</h2><p>Find familiar faces, start a conversation, and make this space your own.</p><Link to="/home/messages" className="welcome-link">Go to messages <ArrowRight size={17} /></Link></div><img src="/social-moments.png" alt="Friends sharing a moment together at a café" /></section><section className="next-card"><div className="section-icon"><MessageCircle size={22} /></div><div><span className="eyebrow">KEEP THE CONVERSATION GOING</span><h2>A little hello goes a long way.</h2><p>Follow someone below, then head to messages to say hi.</p></div><Link to="/home/messages" className="outline-link">Open messages <ArrowRight size={16} /></Link></section></div>
    <section className="people-panel" aria-labelledby="people-heading"><div className="panel-heading"><div><span className="eyebrow">FIND YOUR PEOPLE</span><h2 id="people-heading">Suggested for you</h2></div><UsersRound size={21} /></div><p className="panel-intro">A few people you might like to connect with.</p><div className="people-list">{status === "loading" ? <p className="muted-text">Finding people...</p> : status === "error" ? <p className="muted-text">Couldn&apos;t load suggestions. Please try again later.</p> : allUsers.length ? allUsers.map((person) => <FollowCard key={person._id} elem={person} />) : <p className="muted-text">No suggestions right now. Check back later.</p>}</div><p className="panel-note">A little more connection, a little less scrolling.</p></section></div>
  </div>;
};
export default HomePage;
