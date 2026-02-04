// /src/app/services/http-services/ts
import axios from "axios";

export const http = axios.create({
  withCredentials: true,
});

let isRefreshing = false;

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isRefreshing
    ) {
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // const res = await axios.post("/api/auth/refresh", null, {
        //   withCredentials: true,
        // });
        // if (res.status === 200) {
        //   isRefreshing = false;
        //   return http(originalRequest); // 🔁 retry request เดิม
        // }
      } catch (err) {
        isRefreshing = false;
        console.warn("❌ Refresh failed", err);
        window.dispatchEvent(new CustomEvent("unauthorized"));
      }
    }

    return Promise.reject(error);
  }
);
