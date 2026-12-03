import { useState } from "react";
import { useSelector } from "react-redux";
import { axiosIntance } from "../../config/axiosInstance";

const FollowCard = ({ elem }) => {
  const user = useSelector((state) => state.auth.user);
  const [follow, setFollow] = useState(() => user?.following?.some((item) => (item?._id || item) === elem._id) || false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const toggleFollow = async () => { setPending(true); setError(""); try { await axiosIntance.get(`/users/${follow ? "unfollow" : "follow"}/${elem._id}`); setFollow(!follow); } catch { setError("Please try again."); } finally { setPending(false); } };
  return <div className="person-card"><span className="avatar">{(elem.fullName || elem.username || "U").charAt(0).toUpperCase()}</span><div className="person-info"><strong>{elem.fullName || elem.username}</strong><span>@{elem.username}</span>{error && <span role="alert" className="field-error">{error}</span>}</div><button className={`follow-button${follow ? " following" : ""}`} onClick={toggleFollow} disabled={pending}>{pending ? "..." : follow ? "Following" : "Follow"}</button></div>;
};
export default FollowCard;
