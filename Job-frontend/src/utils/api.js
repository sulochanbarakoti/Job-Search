import axios from "axios";

export const API_BASE_URL = (
  process.env.REACT_APP_API_URL || "http://localhost:3001/api/v1"
).replace(/\/+$/, "");

export const API_ORIGIN = /^https?:\/\//i.test(API_BASE_URL)
  ? new URL(API_BASE_URL).origin
  : window.location.origin;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export default api;
