import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Aperture, ArrowUpRight } from "lucide-react";
import Login from "../components/authComponents/Login";
import Register from "../components/authComponents/Register";

const AuthLayout = () => {
  const navigate = useNavigate();
  const { user, isLoggedin } = useSelector((state) => state.auth);
  const [toggle, setToggle] = useState(true);
  useEffect(() => { if (user !== null && isLoggedin) navigate("/home"); }, [user, isLoggedin, navigate]);
  return (
    <main className="auth-page">
      <div className="auth-shell">
        <div className="auth-visual">
          <img src="/social-moments.png" alt="" />
          <div className="auth-visual-shade" />
          <div className="auth-visual-content"><div className="brand brand-light"><Aperture size={25} strokeWidth={2.2} /><span>instagram<span className="brand-dot">.</span></span></div><div className="visual-copy"><span className="visual-kicker">A LITTLE CLOSER, EVERY DAY <ArrowUpRight size={16} /></span><h2>Life is better<br />together.</h2><p>Stay in the loop with the people and moments that matter most.</p></div><span className="visual-footer">YOUR WORLD, IN ONE PLACE</span></div>
        </div>
        <div className="auth-right"><div className="auth-mobile-brand brand"><Aperture size={24} /><span>instagram<span className="brand-dot">.</span></span></div>{toggle ? <Login setToggle={setToggle} /> : <Register setToggle={setToggle} />}<p className="auth-footnote">A little space for the moments in between.</p></div>
      </div>
    </main>
  );
};
export default AuthLayout;
