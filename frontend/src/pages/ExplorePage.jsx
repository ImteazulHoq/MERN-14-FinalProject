import { Compass, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const ExplorePage = () => <div className="simple-page"><span className="eyebrow">DISCOVER SOMETHING NEW</span><h1>Explore<span className="hello-dot">.</span></h1><div className="simple-empty"><div className="section-icon"><Compass size={26} /></div><h2>More to discover soon.</h2><p>In the meantime, find people to follow on your home page.</p><Link className="outline-link" to="/home">Find people <ArrowRight size={16} /></Link></div></div>;
export default ExplorePage;
