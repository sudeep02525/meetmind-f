// 5. services
import axiosInstance from "./axiosInstance";

export const getProjects = async (params = {}) => {
  const res = await axiosInstance.get("/projects", { params });
  return res.data.data;
};

export const createProject = async (payload) => {
  const res = await axiosInstance.post("/projects", payload);
  return res.data.data;
};

export const getProject = async (projectId) => {
  const res = await axiosInstance.get(`/projects/${projectId}`);
  return res.data.data;
};

export const updateProject = async (projectId, payload) => {
  const res = await axiosInstance.patch(`/projects/${projectId}`, payload);
  return res.data.data;
};

export const deleteProject = async (projectId) => {
  const res = await axiosInstance.delete(`/projects/${projectId}`);
  return res.data.data;
};

export const getProjectMembers = async (projectId) => {
  const res = await axiosInstance.get(`/projects/${projectId}/members`);
  return res.data.data;
};

export const addProjectMember = async (projectId, payload) => {
  const res = await axiosInstance.post(`/projects/${projectId}/members`, payload);
  return res.data.data;
};

export const updateProjectMember = async (projectId, userId, payload) => {
  const res = await axiosInstance.patch(`/projects/${projectId}/members/${userId}`, payload);
  return res.data.data;
};

export const removeProjectMember = async (projectId, userId) => {
  const res = await axiosInstance.delete(`/projects/${projectId}/members/${userId}`);
  return res.data.data;
};

export const getProjectDashboard = async (projectId) => {
  const res = await axiosInstance.get(`/projects/${projectId}/dashboard`);
  return res.data.data;
};
