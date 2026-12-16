// 1. external libraries
import axios from "axios";

// 4. store
import useAuthStore from "@/store/authStore";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1",
  withCredentials: true,
  timeout: 60000,
});

let refreshPromise = null;
let intentionalLogout = false;

export function setIntentionalLogout(val) {
  intentionalLogout = Boolean(val);
}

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
      original?.url?.includes("/auth/logout");

    if (status === 401 && !intentionalLogout && !isAuthCall && !original?._retried) {
      original._retried = true;
      try {
        if (!refreshPromise) {
          refreshPromise = axiosInstance.post("/auth/refresh").finally(() => {
            refreshPromise = null;
          });
        }
        await refreshPromise;
        return axiosInstance(original);
      } catch (refreshError) {
        useAuthStore.getState().clear();
        if (
          typeof window !== "undefined" &&
          !window.location.pathname.startsWith("/login")
        ) {
          window.location.replace("/login?expired=1");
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
