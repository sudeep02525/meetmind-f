// 5. services
import axiosInstance from "./axiosInstance";

export const getUsers = async (params = {}) => {
  const res = await axiosInstance.get("/users", { params });
  return res.data.data;
};

export const inviteUser = async (payload) => {
  const res = await axiosInstance.post("/users/invite", payload);
  return res.data.data;
};

export const resendInvite = async (userId) => {
  const res = await axiosInstance.post(`/users/${userId}/resend-invite`);
  return res.data.data;
};

export const acceptInvite = async (payload) => {
  const res = await axiosInstance.post("/users/accept-invite", payload);
  return res.data.data;
};

export const updateUser = async (userId, payload) => {
  const res = await axiosInstance.patch(`/users/${userId}`, payload);
  return res.data.data;
};

export const deleteUser = async (userId) => {
  const res = await axiosInstance.delete(`/users/${userId}`);
  return res.data.data;
};

export const getMyProfile = async () => {
  const res = await axiosInstance.get("/users/me");
  return res.data.data;
};

export const updateMyProfile = async (payload) => {
  const res = await axiosInstance.patch("/users/me", payload);
  return res.data.data;
};
