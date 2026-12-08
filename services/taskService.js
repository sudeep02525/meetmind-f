// 5. services
import axiosInstance from "./axiosInstance";

export const getTasks = async (params = {}) => {
  const res = await axiosInstance.get("/tasks", { params });
  return res.data.data;
};

export const createTask = async (payload) => {
  const res = await axiosInstance.post("/tasks", payload);
  return res.data.data;
};

export const getTask = async (taskId) => {
  const res = await axiosInstance.get(`/tasks/${taskId}`);
  return res.data.data;
};

export const updateTask = async (taskId, payload) => {
  const res = await axiosInstance.patch(`/tasks/${taskId}`, payload);
  return res.data.data;
};

export const patchTaskStatus = async (taskId, payload) => {
  const res = await axiosInstance.patch(`/tasks/${taskId}/status`, payload);
  return res.data.data;
};

export const deleteTask = async (taskId) => {
  const res = await axiosInstance.delete(`/tasks/${taskId}`);
  return res.data.data;
};

export const getTaskSummary = async () => {
  const res = await axiosInstance.get("/tasks/summary");
  return res.data.data;
};
