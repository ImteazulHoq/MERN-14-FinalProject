import { axiosIntance } from "../../config/axiosInstance";
import { addUser, removeUser, setError } from "../reducers/authSlice";

const errorMessage = (error) => error.response?.data?.message || "The server is unavailable. Please try again later.";

export const userRegisterApi = (data) => async (dispatch) => {
  dispatch(setError(null));
  try {
    const response = await axiosIntance.post("/auth/register", data);
    dispatch(addUser(response.data.user));
  } catch (error) { dispatch(setError(errorMessage(error))); }
};
export const loginUserApi = (data) => async (dispatch) => {
  dispatch(setError(null));
  try {
    const response = await axiosIntance.post("/auth/login", data);
    dispatch(addUser(response.data.user));
  } catch (error) { dispatch(setError(errorMessage(error))); }
};
export const logoutUserApi = () => async (dispatch) => {
  try {
    await axiosIntance.post("/auth/logout");
    dispatch(removeUser());
  } catch (error) { dispatch(setError(errorMessage(error))); }
};
