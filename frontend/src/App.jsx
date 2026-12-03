import { useEffect } from "react";
import { useDispatch } from "react-redux";
import AppRouter from "./router/AppRouter";
import { axiosIntance } from "./config/axiosInstance";
import { addUser, finishLoading } from "./features/reducers/authSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;
    axiosIntance.get("/auth/me")
      .then(({ data }) => { if (active) dispatch(addUser(data.user)); })
      .catch(() => {})
      .finally(() => { if (active) dispatch(finishLoading()); });
    return () => { active = false; };
  }, [dispatch]);

  return <div className="min-h-screen w-full bg-black"><AppRouter /></div>;
};

export default App;
