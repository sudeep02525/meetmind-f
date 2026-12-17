// 5. services
import axiosInstance from "./axiosInstance";

export const getProjectMeetings = async (projectId, params = {}) => {
  const res = await axiosInstance.get(`/projects/${projectId}/meetings`, { params });
  return res.data.data;
};

export const createMeeting = async (projectId, formData, onUploadProgress) => {
  const res = await axiosInstance.post(`/projects/${projectId}/meetings`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });
  return res.data.data;
};

export const getMeeting = async (meetingId) => {
  const res = await axiosInstance.get(`/meetings/${meetingId}`);
  return res.data.data;
};

export const getMeetingStatus = async (meetingId) => {
  const res = await axiosInstance.get(`/meetings/${meetingId}/status`);
  return res.data.data;
};

export const getTranscript = async (meetingId) => {
  const res = await axiosInstance.get(`/meetings/${meetingId}/transcript`);
  return res.data.data;
};

export const getMom = async (meetingId) => {
  const res = await axiosInstance.get(`/meetings/${meetingId}/mom`);
  return res.data.data;
};

export const updateInsights = async (meetingId, payload) => {
  const res = await axiosInstance.patch(`/meetings/${meetingId}/insights`, payload);
  return res.data.data;
};

export const approveMeeting = async (meetingId, payload = {}) => {
  const res = await axiosInstance.post(`/meetings/${meetingId}/approve`, payload);
  return res.data.data;
};

export const reprocessMeeting = async (meetingId) => {
  const res = await axiosInstance.post(`/meetings/${meetingId}/reprocess`);
  return res.data.data;
};

export const updateMeeting = async (meetingId, payload) => {
  const res = await axiosInstance.patch(`/meetings/${meetingId}`, payload);
  return res.data.data;
};

export const deleteMeeting = async (meetingId) => {
  const res = await axiosInstance.delete(`/meetings/${meetingId}`);
  return res.data.data;
};

export const getMeetingSpeakers = async (meetingId) => {
  const res = await axiosInstance.get(`/meetings/${meetingId}/speakers`);
  return res.data.data;
};

export const mapMeetingSpeaker = async (meetingId, speakerId, payload) => {
  const res = await axiosInstance.patch(
    `/meetings/${meetingId}/speakers/${encodeURIComponent(speakerId)}`,
    payload
  );
  return res.data.data;
};
