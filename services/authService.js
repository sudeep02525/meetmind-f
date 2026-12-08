// 5. services
import axiosInstance from "./axiosInstance";

export const registerCompany = async (payload) => {
  const res = await axiosInstance.post("/auth/register-company", payload);
  return res.data.data;
};

export const login = async (payload) => {
  const res = await axiosInstance.post("/auth/login", payload);
  return res.data.data;
};

export const refreshSession = async () => {
  const res = await axiosInstance.post("/auth/refresh");
  return res.data.data;
};

export const logout = async () => {
  const res = await axiosInstance.post("/auth/logout");
  return res.data.data;
};

export const getMe = async () => {
  const res = await axiosInstance.get("/auth/me");
  return res.data.data;
};
