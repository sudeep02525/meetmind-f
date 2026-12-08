// 5. services
import axiosInstance from "./axiosInstance";

export const searchMemory = async (params = {}) => {
  const res = await axiosInstance.get("/search", { params });
  return res.data.data;
};
