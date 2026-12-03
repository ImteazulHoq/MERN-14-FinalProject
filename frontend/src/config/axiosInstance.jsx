import axios from "axios";

export const serverURL = (import.meta.env.VITE_SERVER_URL || "").replace(/\/$/, "");
export const axiosIntance = axios.create({
  baseURL: `${serverURL}/api`,
  withCredentials: true,
  timeout: 15000,
});
