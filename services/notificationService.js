// 5. services
import axiosInstance from "./axiosInstance";

export const getNotifications = async (params = {}) => {
  const res = await axiosInstance.get("/notifications", { params });
  return res.data.data;
};

export const getUnreadCount = async () => {
  const res = await axiosInstance.get("/notifications/unread-count");
  return res.data.data;
};

export const markNotificationRead = async (notificationId) => {
  const res = await axiosInstance.patch(`/notifications/${notificationId}/read`);
  return res.data.data;
};

export const markAllNotificationsRead = async () => {
  const res = await axiosInstance.patch("/notifications/read-all");
  return res.data.data;
};
