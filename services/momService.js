// 5. services
import axiosInstance from "./axiosInstance";

/** Every generated MOM the signed-in user can see (admin: whole company). */
export const getMomHistory = async (filters = {}) => {
  const params = {};
  if (filters.projectId) params.projectId = filters.projectId;
  if (filters.status) params.status = filters.status;
  if (filters.search) params.search = filters.search;
  if (filters.page) params.page = filters.page;
  if (filters.limit) params.limit = filters.limit;

  const res = await axiosInstance.get("/moms/history", { params });
  return res.data.data;
};
