// 1. external libraries
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: 60000,
});

axiosInstance.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    const code = error.response?.data?.code;

    const isAuthCall =
      original?.url?.includes("/auth/refresh") ||
      original?.url?.includes("/auth/login") ||
      original?.url?.includes("/auth/register-company") ||
      original?.url?.includes("/auth/me");

    if (status === 401 && !isAuthCall && !original?._retried) {
      original._retried = true;
      try {
        await axiosInstance.post("/auth/refresh");
        return axiosInstance(original);
      } catch (refreshError) {
        if (typeof window !== "undefined") {
          window.location.href = "/login?expired=1";
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject({
      status: status || 0,
      code: code || "NETWORK_ERROR",
      message:
        error.response?.data?.message ||
        "Could not reach the server. Check that the backend is running.",
      details: error.response?.data?.details || null,
    });
  }
);

export default axiosInstance;
