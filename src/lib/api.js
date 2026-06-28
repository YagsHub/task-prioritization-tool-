import axios from "axios";

const env =
  typeof import.meta !== "undefined" && import.meta.env ? import.meta.env : {};
const API_BASE_URL = env.VITE_API_BASE_URL || "http://localhost:8000";

export const buildApiUrl = (path, baseUrl = API_BASE_URL) => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
};

export const getTimeOfDay = (hours) => {
  if (hours < 12) return "Morning";
  if (hours < 18) return "Afternoon";
  return "Evening";
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Request failed";
    console.error(message);
    return Promise.reject(new Error(message));
  },
);

export const fetchSchedules = async () => {
  const { data } = await api.get("/schedules");
  return data;
};

export const registerUser = async (payload) => {
  const { data } = await api.post("/register", payload);
  return data;
};

export const loginUser = async (payload) => {
  const { data } = await api.post("/login", payload);
  return data;
};

export const addSchedule = async (payload) => {
  const { data } = await api.post("/add-schedule", payload);
  return data;
};

export const updateSchedule = async (id, payload) => {
  const { data } = await api.put(`/schedules/${id}`, payload);
  return data;
};

export const deleteSchedule = async (id) => {
  const { data } = await api.delete(`/schedules/${id}`);
  return data;
};

export default api;
