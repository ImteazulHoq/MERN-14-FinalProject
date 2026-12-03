import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { Link, useParams } from "react-router";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { axiosIntance, serverURL } from "../config/axiosInstance";

const MessagesPage = () => {
  const { id, name } = useParams();
  const { user } = useSelector((state) => state.auth);
  const [message, setMessage] = useState("");
  const [conversations, setConversations] = useState([]);
  const socketRef = useRef(null);
  useEffect(() => {
    if (!user || !id) return;
    setConversations([]);
    const roomId = [user._id, id].sort().join("_");
    const socket = io(import.meta.env.PROD ? "https://mern-14-finalproject-backend.vercel.app" : serverURL || undefined, {
      transports: ["websocket"],
      auth: (callback) => { axiosIntance.post("/auth/socket-token").then(({ data }) => callback({ token: data.token })).catch(() => callback({})); },
    });
    socketRef.current = socket;
    const join = (socket_id) => socket.emit("join-room", { roomId, sender_id: user._id, receiver_id: id, socket_id });
    const receive = (data) => setConversations((previous) => [...previous, data]);
    const load = (data) => setConversations(data || []);
    socket.on("take_SID", join);
    socket.on("receive-msg", receive);
    socket.on("load-old-messages", load);
    return () => { socket.off("take_SID", join); socket.off("receive-msg", receive); socket.off("load-old-messages", load); socket.disconnect(); socketRef.current = null; };
  }, [user, id]);
  const sendMessage = (event) => { event.preventDefault(); const text = message.trim(); if (!text) return; socketRef.current?.emit("send-msg", { sender_id: user._id, receiver_id: id, text, roomId: [user._id, id].sort().join("_") }); setMessage(""); };
  return <div className="chat-view"><header className="chat-header"><Link to="/home/messages" className="chat-back" aria-label="Back to messages"><ArrowLeft size={20} /></Link><span className="avatar">{name?.charAt(0).toUpperCase()}</span><div><strong>{name}</strong><span>Conversation</span></div></header><div className="chat-messages" aria-live="polite">{conversations.length ? conversations.map((conversation, index) => <div key={conversation._id || index} className={`message-row${conversation?.sender_id === user?._id ? " sent" : ""}`}><p>{conversation.content}</p></div>) : <div className="chat-start"><span className="avatar avatar-large">{name?.charAt(0).toUpperCase()}</span><h2>{name}</h2><p>This is the beginning of your conversation.</p></div>}</div><form className="message-form" onSubmit={sendMessage}><label className="sr-only" htmlFor="message-input">Message {name}</label><input id="message-input" value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault(); }} placeholder="Write a message..." /><button disabled={!message.trim()} type="submit" aria-label="Send message"><Send size={19} /></button></form></div>;
};
export default MessagesPage;
