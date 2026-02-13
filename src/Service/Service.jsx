import API from "./Api";  // ✅ Centralized Api instance with auto-refresh
const API_BASE_URL = "https://hominex-be-1.onrender.com";
// const API_BASE_URL = "http://127.0.0.1:8000";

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


// ========================== This Is For Contractor Payment =======================================

// ------------------- Get all payments -------------------
export const getPayments = async (token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/payments/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch payments" };
  }
};

// ------------------- Get single payment by ID -------------------
export const getPaymentById = async (id, token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/contractor/payments/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch payment record" };
  }
};

// ------------------- Create new payment -------------------
export const createPayment = async (data, token) => {
  try {
    const response = await API.post(`${API_BASE_URL}/contractor/payments/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create payment" };
  }
};

// ------------------- Update payment -------------------
export const updatePayment = async (id, data, token) => {
  try {
    const response = await API.put(`${API_BASE_URL}/contractor/payments/${id}/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update payment" };
  }
};

// ------------------- Partial update payment -------------------
export const partialUpdatePayment = async (id, data, token) => {
  try {
    const response = await API.patch(`${API_BASE_URL}/contractor/payments/${id}/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update payment" };
  }
};

// ------------------- Delete payment -------------------
export const deletePayment = async (id, token) => {
  try {
    const response = await API.delete(`${API_BASE_URL}/contractor/payments/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete payment" };
  }
};


// =====================labour/Mistri Employee Id ============================

// ------------------- Get all Labour/Mistri -------------------
export const getLabours = async (token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/labour-mistri/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch labour list" };
  }
};

// ------------------- Get single Labour by ID -------------------
export const getLabourById = async (id, token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/labour-mistri/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch labour record" };
  }
};

// ------------------- Create new Labour -------------------
export const createLabour = async (data, token) => {
  try {
    const response = await API.post(`${API_BASE_URL}/labour-mistri/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create labour record" };
  }
};

// ------------------- Update Labour -------------------
export const updateLabour = async (id, data, token) => {
  try {
    const response = await API.put(`${API_BASE_URL}/labour-mistri/${id}/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update labour record" };
  }
};

// ------------------- Partial Update Labour -------------------
export const partialUpdateLabour = async (id, data, token) => {
  try {
    const response = await API.patch(`${API_BASE_URL}/labour-mistri/${id}/`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update labour record" };
  }
};

// ------------------- Delete Labour -------------------
export const deleteLabour = async (id, token) => {
  try {
    const response = await API.delete(`${API_BASE_URL}/labour-mistri/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete labour record" };
  }
};



// =========Home Space Crud For Post And Comment ==============================
// ------------------- Get all Posts -------------------
export const getAllPosts = async (token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/posts/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch posts" };
  }
};

// ------------------- Get Single Post by ID -------------------
export const getPostById = async (id, token) => {
  try {
    const response = await API.get(`${API_BASE_URL}/posts/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch post details" };
  }
};

// ------------------- Create New Post -------------------
export const createPost = async (data, token) => {
  try {
    const response = await API.post(`${API_BASE_URL}/posts/`, data, {
      headers: {
        "Content-Type": "multipart/form-data", // image upload allowed
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create post" };
  }
};

// ------------------- Update Post (Full) -------------------
export const updatePost = async (id, data, token) => {
  try {
    const response = await API.put(`${API_BASE_URL}/posts/${id}/`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update post" };
  }
};

// ------------------- Partial Update Post -------------------
export const partialUpdatePost = async (id, data, token) => {
  try {
    const response = await API.patch(`${API_BASE_URL}/posts/${id}/`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to partially update post" };
  }
};

// ------------------- Delete Post -------------------
export const deletePost = async (id, token) => {
  try {
    const response = await API.delete(`${API_BASE_URL}/posts/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete post" };
  }
};

// ------------------- Like / Unlike a Post -------------------
export const likePost = async (id, token) => {
  try {
    const response = await API.patch(`${API_BASE_URL}/posts/${id}/like/`, null, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to like/unlike post" };
  }
};

// ------------------- Get Comments for a Post -------------------
export const getComments = async (postId, token) => {
  try {
    const response = await API.get(
      `${API_BASE_URL}/posts/${postId}/comments/`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch comments" };
  }
};

// ------------------- Create Comment for a Post -------------------
export const createComment = async (postId, data, token) => {
  try {
    const response = await API.post(
      `${API_BASE_URL}/posts/${postId}/comments/`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to create comment" };
  }
};


// ===================== USER PROFILE API =======================

// --- Get Own Profile / Another User Profile ---
export const getProfile = async (userId, token) => {
  try {
    const url = userId
      ? `${API_BASE_URL}/users/${userId}/profile/`
      : `${API_BASE_URL}/profile/`;

    const res = await API.get(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch profile" };
  }
};

// --- Update Profile (PATCH with FormData) ---
export const updateProfile = async (formData, token) => {
  try {
    const res = await API.patch(`${API_BASE_URL}/profile/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to update profile" };
  }
};

// ===================== USER POSTS =======================

// Get all posts of user
export const getUserPosts = async (userId, token) => {
  try {
    const url = userId
      ? `${API_BASE_URL}/user/${userId}/posts/`
      : `${API_BASE_URL}/user/posts/`;

    const res = await API.get(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch posts" };
  }
};

// Update a post caption
export const updatePostCaption = async (postId, data, token) => {
  try {
    const res = await API.patch(
      `${API_BASE_URL}/posts/${postId}/`,
      data,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to save post" };
  }
};

// Delete a post
export const removePost = async (postId, token) => {
  try {
    const res = await API.delete(`${API_BASE_URL}/posts/${postId}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to delete post" };
  }
};

// ===================== COMMENTS APIs =======================

// Get comments
export const getPostComments = async (postId, token) => {
  try {
    const res = await API.get(
      `${API_BASE_URL}/posts/${postId}/comments/`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch comments" };
  }
};

// Create new comment
export const addPostComment = async (postId, data, token) => {
  try {
    const res = await API.post(
      `${API_BASE_URL}/posts/${postId}/comments/`,
      data,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to add comment" };
  }
};

// ===================== RESUME APIs =======================

// Fetch resume
export const getResume = async (userId, token) => {
  try {
    const url = userId
      ? `${API_BASE_URL}/resume/${userId}/`
      : `${API_BASE_URL}/resume/`;

    const res = await API.get(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });

    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch resume" };
  }
};

// Save resume
export const updateResume = async (data, token) => {
  try {
    const res = await API.patch(`${API_BASE_URL}/resume/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to save resume" };
  }
};

// ===================== LABOUR / PAYMENT FOR EMPLOYEE SELF PANEL =====================

// 1. Fetch employee self ID (labour/mistri self-profile)
export const getEmployeeSelfId = async (token) => {
  try {
    const res = await API.get(`${API_BASE_URL}/labour-mistri/`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch employee ID" };
  }
};

// 2. Get attendance by employeeId
export const getAttendanceByEmployee = async (employeeId, token) => {
  try {
    const res = await API.get(
      `${API_BASE_URL}/contractor/attendance-by-employee/?employee_id=${employeeId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch attendance data" };
  }
};

// 3. Get payment history by employeeId
export const getPaymentByEmployee = async (employeeId, token) => {
  try {
    const res = await API.get(
      `${API_BASE_URL}/contractor/payment-by-employee/?employee_id=${employeeId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  } catch (err) {
    throw err.response?.data || { error: "Failed to fetch payment history" };
  }
};
