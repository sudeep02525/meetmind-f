// 5. services
import axiosInstance from "./axiosInstance";

export const getMyCompany = async () => {
  const res = await axiosInstance.get("/companies/me");
  return res.data.data;
};

export const updateMyCompany = async (payload) => {
  const res = await axiosInstance.patch("/companies/me", payload);
  return res.data.data;
};

export const getCompanyDashboard = async () => {
  const res = await axiosInstance.get("/companies/me/dashboard");
  return res.data.data;
};

export const getMomTemplate = async () => {
  const res = await axiosInstance.get("/companies/me/mom-template");
  return res.data.data;
};

export const updateMomTemplate = async (payload) => {
  const res = await axiosInstance.patch("/companies/me/mom-template", payload);
  return res.data.data;
};
