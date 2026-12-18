// 5. services
import axiosInstance from "./axiosInstance";

export const registerCompany = async (payload) => {
  const res = await axiosInstance.post("/auth/register-company", payload);
  return res.data.data;
};

export const login = async (payload) => {
  const res = await axiosInstance.post("/login", payload);
  return res.data.data;
};

export const refreshSession = async () => {
  const res = await axiosInstance.post("/refresh");
  return res.data.data;
};

export const logout = async () => {
  const res = await axiosInstance.post("/logout");
  return res.data.data;
};

export const getMe = async () => {
  const res = await axiosInstance.get("/me");
  return res.data.data;
};
