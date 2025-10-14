// services/Api.js
import axios from "axios";
import config from ".";

const API = axios.create({
  baseURL: config.apiBaseURL,
  timeout: config.apiTimeout,
  xsrfHeaderName: "X-CSRFToken",
  xsrfCookieName: "csrftoken",
  withCredentials: true, // ✅ Fixed typo
});

// Request interceptor
API.interceptors.request.use(
  (req) => req,
  (error) => Promise.reject(error)
);

// Response interceptor
API.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject(error)
);

export default API;
