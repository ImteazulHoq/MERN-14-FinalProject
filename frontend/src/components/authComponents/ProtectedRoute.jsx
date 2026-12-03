import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const { user, isLoggedin, isLoading } = useSelector((state) => state.auth);
  if (isLoading) return <div role="status" className="p-6 text-white">Loading your session...</div>;
  return isLoggedin && user ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
