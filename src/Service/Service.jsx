import API from "./Api";  // ✅ Centralized Api instance with auto-refresh
const API_BASE_URL = "http://127.0.0.1:8000";

// --- Login User ---
export const loginUser = async (data) => {
  try {
    const response = await API.post(`${API_BASE_URL}/api/login/`, data);
    const { access, refresh } = response.data;
    localStorage.setItem("hominexAccessToken", access);
    localStorage.setItem("hominexRefreshToken", refresh);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Login failed" };
  }
};

// --- Register User ---
export const registerUser = async (data) => {
  try {
    const response = await API.post(`${API_BASE_URL}/api/register/`, data);
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Registration failed" };
  }
};

// -------------------
// Get all workers
// -------------------
export const getWorkers = async (token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/workers/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch workers" };
  }
};

// -------------------
// Get single worker
// -------------------
export const getWorker = async (id, token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/workers/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch worker" };
  }
};

// -------------------
// Create new worker
// -------------------
export const createWorker = async (data, token) => {
  try {
    const response = await API.post(`${API_BASE_URL}/contractor/workers/`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create worker" };
  }
};

// -------------------
// Update worker (PUT)
// -------------------
export const updateWorker = async (id, data, token) => {
  try {
    const response = await API.put(`${API_BASE_URL}/contractor/workers/${id}/`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update worker" };
  }
};

// -------------------
// Delete worker
// -------------------
export const deleteWorker = async (id, token) => {
  try {
    const response = await API.delete(`${API_BASE_URL}/contractor/workers/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete worker" };
  }
};

// ✅ Set User Role
export const setUserRole = async (role) => {
  try {
    const token = localStorage.getItem("hominexAccessToken");
    const response = await API.post(
      `${API_BASE_URL}/set-role/`,
      { role },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to set user role" };
  }
};

// ✅ Update User Role
export const updateUserRole = async (role) => {
  try {
    const token = localStorage.getItem("hominexAccessToken");
    const response = await API.put(
      `${API_BASE_URL}/set-role/`,
      { role },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to set user role" };
  }
};


// ========================== This Is For Contractor Add Project =======================================

// ------------------- Get all projects -------------------
export const getProjects = async (token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/projects/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch projects" };
  }
};

// ------------------- Get single project by ID -------------------
export const getProject = async (id, token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/projects/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch project" };
  }
};

// ------------------- Create new project -------------------
export const createProject = async (data, token) => {
  try {
    const response = await API.post(`${API_BASE_URL}/contractor/projects/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create project" };
  }
};

// ------------------- Update project -------------------
export const updateProject = async (id, data, token) => {
  try {
    const response = await API.put(`${API_BASE_URL}/contractor/projects/${id}/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update project" };
  }
};

// ------------------- Delete project -------------------
export const deleteProject = async (id, token) => {
  try {
    const response = await API.delete(`${API_BASE_URL}/contractor/projects/${id}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete project" };
  }
};


// ========================== This Is For Contractor Employ Attendance =======================================

// ----------------------Get All Attendance ----------------------
export const getAttendance = async (token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/attendance/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch attendance" };
  }
};


// ----------------------Get Attendance  By Id----------------------
export const getAttendanceById = async (id, token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/attendance/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch attendance record" };
  }
};

// ----------------------Create New  Attendance ----------------------
export const createAttendance = async (data, token) => {
  try {
    const response = await API.post(`${API_BASE_URL}/contractor/attendance/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create attendance" };
  }
};

// ----------------------Update  Attendance ----------------------
export const updateAttendance = async (id, data, token) => {
  try {
    const response = await API.put(`${API_BASE_URL}/contractor/attendance/${id}/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update attendance" };
  }
};

export const PartialupdateAttendance = async (id, data, token) => {
  try {
    const response = await API.patch(`${API_BASE_URL}/contractor/attendance/${id}/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update attendance" };
  }
};

// ----------------------Delete  Attendance ---------------------- 
export const deleteAttendance = async (id, token) => {
  try {
    const response = await API.delete(`${API_BASE_URL}/contractor/attendance/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete attendance" };
  }
};
