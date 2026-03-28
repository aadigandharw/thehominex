import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Paper,
  IconButton,
  Box,
  Stack,
  MenuItem,
  Checkbox,
  FormControlLabel,
  InputAdornment,
} from "@mui/material";
import { Edit, Delete, Call, Visibility, Search } from "@mui/icons-material";
import {
  getWorkers,
  getWorker,
  createWorker,
  updateWorker,
  deleteWorker,
} from "../../Service/Service";

// const API_BASE_URL = "http://127.0.0.1:8000";
const API_BASE_URL = "https://hominex-be-1.onrender.com";
// for Cloudnary
// const CLOUDINARY_BASE ="https://res.cloudinary.com/dtffdjd8ad/";

const WorkerDetails = () => {
  const [workers, setWorkers] = useState([]);
  const [filteredWorkers, setFilteredWorkers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editWorkerId, setEditWorkerId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    aadhaar: "",
    photo: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    worker_category: "Labour",
    skills_description: "",
    experience_years: "",
    availability_status: true,
    joining: "",
  });
  const [previewPhoto, setPreviewPhoto] = useState("");
  const [viewOpen, setViewOpen] = useState(false);
  const [viewWorker, setViewWorker] = useState(null);
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  // --- Top Controls ---
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const fetchWorkers = async () => {
    try {
      const token = localStorage.getItem("hominexAccessToken");
      const data = await getWorkers(token);
      setWorkers(data);
      setFilteredWorkers(data);
    } catch (err) {
      console.error("Failed to fetch workers:", err);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  // --- Filtering, Searching ---
  useEffect(() => {
    let temp = [...workers];

    // Search
    if (searchTerm) {
      temp = temp.filter(
        (w) =>
          w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          w.phone.includes(searchTerm),
      );
    }

    // Filter by category
    if (categoryFilter !== "All") {
      temp = temp.filter((w) => w.worker_category === categoryFilter);
    }

    setFilteredWorkers(temp);
  }, [searchTerm, categoryFilter, workers]);

  // --- Modals / Handlers ---
  const handleOpen = async (worker = null) => {
    const token = localStorage.getItem("hominexAccessToken");

    if (worker) {
      const data = await getWorker(worker.id, token);
      setEditWorkerId(worker.id);
      setForm(data);
      setPreviewPhoto("");
    } else {
      setEditWorkerId(null);
      setForm({
        name: "",
        phone: "",
        email: "",
        aadhaar: "",
        photo: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        worker_category: "Labour",
        skills_description: "",
        experience_years: "",
        availability_status: true,
        joining: "",
      });
      setPreviewPhoto("");
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditWorkerId(null);
    setForm({
      name: "",
      phone: "",
      email: "",
      aadhaar: "",
      photo: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      worker_category: "Labour",
      skills_description: "",
      experience_years: "",
      availability_status: true,
      joining: "",
    });
    setPreviewPhoto("");
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("hominexAccessToken");

      const requiredFields = [
        "name",
        "phone",
        "address",
        "email",
        // "city",
        // "state",
        // "pincode",
        "worker_category",
        // "skills_description",
        // "experience_years",
        // "joining",
      ];

      for (let field of requiredFields) {
        if (!form[field]) {
          alert(`${field} is required`);
          return;
        }
      }

      const formData = new FormData();

      for (const key in form) {
        if (key === "photo") {
          if (form.photo instanceof File) {
            formData.append("photo", form.photo);
          }
        } else if (key === "city" || key === "state" || key === "pincode" || key == "email") {
          formData.append(key, form[key] || "NA");
        } else {
          formData.append(key, form[key]);
        }
      }

      if (editWorkerId) await updateWorker(editWorkerId, formData, token);
      else await createWorker(formData, token);

      fetchWorkers();
      handleClose();
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("ERROR RESPONSE:", error?.response);
      console.log("ERROR DATA:", error?.response?.data);

      alert(JSON.stringify(error?.response?.data || error));
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("hominexAccessToken");
    await deleteWorker(id, token);
    fetchWorkers();
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (name === "photo" && files.length > 0) {
      const reader = new FileReader();
      reader.onload = () => setPreviewPhoto(reader.result);
      reader.readAsDataURL(files[0]);
      setForm({ ...form, photo: files[0] });
    } else if (type === "checkbox") setForm({ ...form, [name]: checked });
    else setForm({ ...form, [name]: value });
  };

  const handleViewDetails = (worker) => {
    setViewWorker(worker);
    setViewOpen(true);
  };
  const handleCloseView = () => setViewOpen(false);
  const handleViewImage = (url) => {
    //setImageUrl(`${API_BASE_URL}${url}`);
    setImageUrl(url);
    setImageDialogOpen(true);
  };
  const handleCloseImageDialog = () => {
    setImageDialogOpen(false);
    setImageUrl("");
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h5" gutterBottom fontWeight="bold">
        Worker Details
      </Typography>

      {/* --- Top Controls --- */}
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        justifyContent="flex-start"
        sx={{ mb: 2, overflowX: "auto", width: "100%" }}
      >
        <TextField
          size="small"
          placeholder="Search by Name or Mobile"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 150, flexShrink: 0 }}
        />
        <TextField
          select
          size="small"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          sx={{ minWidth: 120, flexShrink: 0 }}
        >
          <MenuItem value="All">All Categories</MenuItem>
          <MenuItem value="Labour">Labour</MenuItem>
          <MenuItem value="Mistri">Mistri</MenuItem>
        </TextField>
        <Button
          variant="contained"
          onClick={() => handleOpen()}
          sx={{
            px: 3,
            py: 1,
            borderRadius: 1,
            textTransform: "none",
            flexShrink: 0,
          }}
        >
          + Add Worker
        </Button>
      </Stack>

      {/* --- Table --- */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          boxShadow: 3,
          overflowX: "auto",
          maxHeight: "70vh",
        }}
      >
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell>
                <b>Profile</b>
              </TableCell>
              <TableCell>
                <b>Name</b>
              </TableCell>
              <TableCell>
                <b>Worker ID</b>
              </TableCell>
              <TableCell>
                <b>Mobile</b>
              </TableCell>

              <TableCell>
                <b>Address</b>
              </TableCell>
              <TableCell>
                <b>Category</b>
              </TableCell>
              <TableCell>
                <b>Cost/Day</b>
              </TableCell>
              <TableCell>
                <b>Available</b>
              </TableCell>

              <TableCell>
                <b>Joining</b>
              </TableCell>
              <TableCell
                sx={{
                  position: "sticky",
                  right: 0,
                  backgroundColor: "#f0f0f0",
                  zIndex: 2,
                  minWidth: 120,
                  textAlign: "center",
                }}
              >
                <b>Action</b>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredWorkers.map((worker, index) => (
              <TableRow
                key={worker.id}
                sx={{
                  backgroundColor: index % 2 === 0 ? "#f9fbff" : "#fff",
                  "&:hover": { backgroundColor: "#e3f2fd" },
                }}
              >
                <TableCell>
                  {worker.photo ? (
                    <img
                      // src={`${API_BASE_URL}${worker.photo}`}
                      src={worker.photo}
                      alt="DP"
                      style={{
                        width: 35,
                        height: 35,
                        borderRadius: "50%",
                        cursor: "pointer",
                      }}
                      onClick={() => handleViewImage(worker.photo)}
                    />
                  ) : (
                    "No Photo"
                  )}
                </TableCell>
                <TableCell>{worker.name}</TableCell>
                <TableCell>{worker.employee_id}</TableCell>
                <TableCell>{worker.phone}</TableCell>
                {/* <TableCell>{worker.email || "-"}</TableCell> */}
                {/* <TableCell>{worker.aadhaar || "-"}</TableCell> */}
                <TableCell>{worker.address}</TableCell>
                {/* <TableCell>{worker.city}</TableCell> */}
                {/* <TableCell>{worker.state}</TableCell> */}
                {/* <TableCell>{worker.pincode}</TableCell> */}
                <TableCell>{worker.worker_category}</TableCell>
                {/* <TableCell>{worker.skills_description}</TableCell> */}
                {/* This Is For Worker One Day Cost == According To Thier Salary */}
                <TableCell>{worker.experience_years}</TableCell>
                <TableCell>
                  {worker.availability_status ? "Yes" : "No"}
                </TableCell>
                <TableCell>{worker.joining}</TableCell>
                <TableCell
                  sx={{
                    position: "sticky",
                    right: 0,
                    backgroundColor: "#f0f0f0",
                  }}
                >
                  <Stack direction="row" spacing={0.1} justifyContent="center">
                    <IconButton
                      color="info"
                      onClick={() => handleViewDetails(worker)}
                    >
                      <Visibility fontSize="small" />
                    </IconButton>
                    <IconButton
                      color="primary"
                      onClick={() => handleOpen(worker)}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(worker.id)}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                    <IconButton color="success" href={`tel:${worker.phone}`}>
                      <Call fontSize="small" />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
            boxShadow: "0px 8px 24px rgba(0,0,0,0.2)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            fontSize: "1.3rem",
            textAlign: "center",
            pb: 1,
            borderBottom: "2px solid #1976d2",
            color: "#0a0f2c",
          }}
        >
          {editWorkerId ? "✏️ Edit Worker" : "➕ Add Worker"}
        </DialogTitle>
        <DialogContent dividers sx={{ mt: 2 }}>
          <Stack spacing={2}>
            <TextField
              label="Name"
              name="name"
              fullWidth
              variant="outlined"
              value={form.name}
              onChange={handleChange}
            />

            <TextField
              label="Mobile Number"
              name="phone"
              fullWidth
              variant="outlined"
              value={form.phone}
              onChange={handleChange}
            />
            <TextField
              label="Email"
              placeholder = "example@gmai.com"
              name="email"
              fullWidth
              variant="outlined"
              value={form.email}
              onChange={handleChange}
            />
            {/* <TextField
              label="Aadhaar (optional)"
              name="aadhaar"
              fullWidth
              variant="outlined"
              value={form.aadhaar}
              onChange={handleChange}
            /> */}
            <TextField
              label="Address / Gaon"
              name="address"
              fullWidth
              variant="outlined"
              value={form.address}
              onChange={handleChange}
            />
            {/* <TextField
              label="City"
              name="city"
              fullWidth
              variant="outlined"
              value={form.city}
              onChange={handleChange}
            />
            <TextField
              label="State"
              name="state"
              fullWidth
              variant="outlined"
              value={form.state}
              onChange={handleChange}
            />
            <TextField
              label="Pincode"
              name="pincode"
              fullWidth
              variant="outlined"
              value={form.pincode}
              onChange={handleChange}
            /> */}
            <TextField
              select
              label="Worker Category"
              name="worker_category"
              fullWidth
              value={form.worker_category}
              onChange={handleChange}
            >
              <MenuItem value="Labour">Labour</MenuItem>
              <MenuItem value="Mistri">Mistri</MenuItem>
            </TextField>
            {/* <TextField
              label="Skills Description"
              name="skills_description"
              fullWidth
              variant="outlined"
              value={form.skills_description}
              onChange={handleChange}
            /> */}
            <TextField
              label="Cost/Day"
              name="experience_years"
              type="number"
              fullWidth
              variant="outlined"
              value={form.experience_years}
              onChange={handleChange}
            />
            <FormControlLabel
              control={
                <Checkbox
                  name="availability_status"
                  checked={form.availability_status}
                  onChange={handleChange}
                />
              }
              label="Available"
            />
            <TextField
              label="Joining Date"
              name="joining"
              type="date"
              fullWidth
              value={form.joining}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
            <Button variant="contained" component="label">
              Upload Photo
              <input type="file" name="photo" hidden onChange={handleChange} />
            </Button>
            {previewPhoto ? (
              <img
                src={previewPhoto}
                alt="Preview"
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "10px",
                  marginTop: 10,
                }}
              />
            ) : form.photo ? (
              <img
                // src={`${API_BASE_URL}${form.photo}`}
                src={form.photo}
                alt="Preview"
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "10px",
                  marginTop: 10,
                }}
              />
            ) : null}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "flex-end", pr: 2, pb: 2 }}>
          <Button
            onClick={handleClose}
            sx={{ textTransform: "none", borderRadius: 2, px: 3 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            sx={{
              textTransform: "none",
              borderRadius: 2,
              px: 3,
              background: "linear-gradient(90deg,#1976d2,#42a5f5)",
              boxShadow: "0px 4px 12px rgba(25,118,210,0.4)",
              "&:hover": {
                background: "linear-gradient(90deg,#1565c0,#1e88e5)",
              },
            }}
          >
            {editWorkerId ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Modal */}
      <Dialog open={viewOpen} onClose={handleCloseView} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
          {viewWorker?.name} Details
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            {viewWorker?.photo && (
              <img
                // src={`${API_BASE_URL}${viewWorker.photo}`}
                src={viewWorker.photo}
                alt="Profile"
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "10px",
                  margin: "0 auto",
                }}
              />
            )}
            <TextField
              label="Name"
              value={viewWorker?.name}
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Employee ID"
              value={viewWorker?.employee_id}
              fullWidth
              InputProps={{ readOnly: true }}
            />

            <TextField
              label="Mobile"
              value={viewWorker?.phone}
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Email"
              value={viewWorker?.email}
              fullWidth
              InputProps={{ readOnly: true }}
            />
            {/* <TextField
              label="Aadhaar"
              value={viewWorker?.aadhaar}
              fullWidth
              InputProps={{ readOnly: true }}
            /> */}
            <TextField
              label="Address"
              value={viewWorker?.address}
              fullWidth
              InputProps={{ readOnly: true }}
            />
            {/* <TextField
              label="City"
              value={viewWorker?.city}
              fullWidth
              InputProps={{ readOnly: true }}
            /> */}
            {/* <TextField
              label="State"
              value={viewWorker?.state}
              fullWidth
              InputProps={{ readOnly: true }}
            /> */}
            {/* <TextField
              label="Pincode"
              value={viewWorker?.pincode}
              fullWidth
              InputProps={{ readOnly: true }}
            /> */}
            <TextField
              label="Category"
              value={viewWorker?.worker_category}
              fullWidth
              InputProps={{ readOnly: true }}
            />
            {/* <TextField
              label="Skills"
              value={viewWorker?.skills_description}
              fullWidth
              InputProps={{ readOnly: true }}
            /> */}
            {/* Cost/Day == Experience */}
            <TextField
              label="Cost/Day"
              value={viewWorker?.experience_years}
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Available"
              value={viewWorker?.availability_status ? "Yes" : "No"}
              fullWidth
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Joining"
              value={viewWorker?.joining}
              fullWidth
              InputProps={{ readOnly: true }}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button
            onClick={handleCloseView}
            sx={{ textTransform: "none", borderRadius: 2, px: 3 }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Image Dialog */}
      <Dialog open={imageDialogOpen} onClose={handleCloseImageDialog}>
        <img
          src={imageUrl}
          alt="Worker"
          style={{ maxWidth: 400, maxHeight: 400, borderRadius: 10 }}
        />
      </Dialog>
    </Container>
  );
};

export default WorkerDetails;
