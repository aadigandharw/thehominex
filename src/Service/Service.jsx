import axios from "axios";
const API_BASE_URL = "http://127.0.0.1:8000";
// const API_BASE_URL = "http://127.0.0.1:8000";


export const loginUser = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/login/`, data);
    // ✅ JWT token received from backend
    const { access, refresh } = response.data;
    localStorage.setItem("hominexAccessToken", access);
    localStorage.setItem("hominexRefreshToken", refresh);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Login failed" };
  }
};

// --- Auth APIs ---
export const registerUser = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/register/`, data);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Registration failed" };
  }
};


// ----------------- For Contractor WorkerDetails ===================
// -------------------
// Get all workers
// -------------------
export const getWorkers = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/contractor/workers/`);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch workers" };
  }
};

// -------------------
// Get single worker
// -------------------
export const getWorker = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/contractor/workers/${id}/`);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch worker" };
  }
};

// -------------------
// Create new worker
// -------------------
export const createWorker = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/contractor/workers/`, data, {
      headers: { "Content-Type": "multipart/form-data" }, // for image upload
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create worker" };
  }
};

// -------------------
// Update worker (PUT)
// -------------------
export const updateWorker = async (id, data) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/contractor/workers/${id}/`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update worker" };
  }
};

// -------------------
// Delete worker
// -------------------
export const deleteWorker = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/contractor/workers/${id}/`);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete worker" };
  }
};