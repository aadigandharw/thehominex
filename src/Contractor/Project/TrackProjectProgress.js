// src/pages/contractor/TrackProjectProgress.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  Stack,
  Chip,
  Avatar,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  LinearProgress,
  Autocomplete,
  useMediaQuery,
  IconButton,
  Tooltip,
  Divider,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import EditIcon from "@mui/icons-material/Edit";
import { getProjects, updateProject, getWorkers } from "../../Service/Service";
import { useNavigate } from "react-router-dom";

// const API_BASE_URL = "http://127.0.0.1:8000";
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const TrackProjectProgress = () => {
  const [projects, setProjects] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [openWorkerDialog, setOpenWorkerDialog] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    location: "",
    start_date: "",
    target_date: "",
    employees: [],
  });

  const token = localStorage.getItem("hominexAccessToken");
  const navigate = useNavigate();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects(token);
        setProjects(data || []);
      } catch (err) {
        console.error("Failed to fetch projects:", err);
      }
    };
    fetchProjects();
  }, [token]);

  // Fetch all workers
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const data = await getWorkers(token);
        setWorkers(data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchWorkers();
  }, [token]);

  // Edit project
  const handleOpenEditDialog = (project) => {
    setSelectedProject(project);
    setEditForm({ ...project });
    setOpenEditDialog(true);
  };

  const handleCloseEditDialog = () => {
    setOpenEditDialog(false);
    setSelectedProject(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm({ ...editForm, [name]: value });
  };

  const handleEmployeesChange = (event, value) => {
    setEditForm({ ...editForm, employees: value });
  };

  const handleSaveEdit = async () => {
    try {
      const payload = {
        ...editForm,
        employees_ids: editForm.employees.map((w) => w.id),
      };
      await updateProject(selectedProject.id, payload, token);
      setProjects(
        projects.map((p) => (p.id === selectedProject.id ? { ...editForm } : p))
      );
      handleCloseEditDialog();
      alert("Project updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update project");
    }
  };

  const getCategoryWorkers = (project, category) => {
    if (!project?.employees) return [];
    return project.employees.filter(
      (e) => (e.worker_category || "").toLowerCase() === category.toLowerCase()
    );
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        mt: 4,
        mb: 8,
        px: isMobile ? 2 : 4,
      }}
    >
      <Typography
        variant={isMobile ? "h5" : "h4"}
        gutterBottom
        sx={{ fontWeight: 700, textAlign: isMobile ? "center" : "left" }}
      >
        🚧 Track Project Progress
      </Typography>

      {projects.length === 0 ? (
        <Paper
          elevation={4}
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 3,
            mt: 4,
            background: "#f9fbff",
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            ⚠️ No projects found!
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate("/contractor/project-NewProject")}
          >
            + Add Project
          </Button>
        </Paper>
      ) : (
        projects.map((project, idx) => {
          const mistriWorkers = getCategoryWorkers(project, "Mistri");
          const labourWorkers = getCategoryWorkers(project, "Labour");
          const overallProgress =
            project.employees && project.employees.length
              ? Math.round(
                  project.employees.reduce(
                    (acc, e) => acc + (e.progress || 0),
                    0
                  ) / project.employees.length
                )
              : 0;

          return (
            <Paper
              key={project.id}
              elevation={3}
              sx={{
                p: isMobile ? 2 : 3,
                mb: 3,
                borderRadius: 3,
                background: "linear-gradient(145deg, #f5f9ff, #ffffff)",
                boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems={isMobile ? "flex-start" : "center"}
                spacing={1}
              >
                <Typography
                  variant={isMobile ? "subtitle1" : "h6"}
                  sx={{ fontWeight: 700 }}
                >
                  {idx + 1}. {project.name}
                </Typography>

                <Tooltip title="Edit Project">
                  <IconButton
                    size={isMobile ? "small" : "medium"}
                    color="primary"
                    onClick={() => handleOpenEditDialog(project)}
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>
              </Stack>

              <Typography
                variant="body2"
                sx={{
                  mb: 1,
                  fontSize: isMobile ? "0.9rem" : "1rem",
                  fontWeight: 600,
                  color: "#333",
                }}
              >
                📍 {project.location}
                <br />
                🗓 Start: {project.start_date} | 🎯 Target: {project.target_date}
              </Typography>

              <LinearProgress
                variant="determinate"
                value={overallProgress}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  mb: 2,
                  backgroundColor: "#e6e9f0",
                }}
              />

              <Stack
                direction={isMobile ? "column" : "row"}
                spacing={2}
                sx={{ mb: 2 }}
              >
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  👷 Total Employees: {project.employees?.length || 0}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  🛠 Mistri: {mistriWorkers.length}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  👷 Labour: {labourWorkers.length}
                </Typography>
              </Stack>

              <Divider sx={{ mb: 1 }} />

              <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
                sx={{
                  mb: 1,
                  justifyContent: isMobile ? "center" : "flex-start",
                }}
              >
                {mistriWorkers.map((w) => (
                  <Chip
                    key={w.id}
                    label={w.name}
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                      setSelectedWorker(w);
                      setOpenWorkerDialog(true);
                    }}
                    avatar={
                      <Avatar
                        src={w.photo ? `${API_BASE_URL}${w.photo}` : undefined}
                      >
                        {w.name ? w.name.charAt(0) : ""}
                      </Avatar>
                    }
                    sx={{ mb: 1 }}
                  />
                ))}
              </Stack>

              <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
                sx={{ justifyContent: isMobile ? "center" : "flex-start" }}
              >
                {labourWorkers.map((w) => (
                  <Chip
                    key={w.id}
                    label={w.name}
                    color="secondary"
                    variant="outlined"
                    onClick={() => {
                      setSelectedWorker(w);
                      setOpenWorkerDialog(true);
                    }}
                    avatar={
                      <Avatar
                        src={w.photo ? `${API_BASE_URL}${w.photo}` : undefined}
                      >
                        {w.name ? w.name.charAt(0) : ""}
                      </Avatar>
                    }
                    sx={{ mb: 1 }}
                  />
                ))}
              </Stack>
            </Paper>
          );
        })
      )}

      {/* Worker Dialog */}
      <Dialog
        open={openWorkerDialog}
        onClose={() => setOpenWorkerDialog(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>👤 Worker Details</DialogTitle>
        <DialogContent>
          {selectedWorker && (
            <Stack spacing={2} alignItems="center" sx={{ mt: 1 }}>
              <Avatar
                src={
                  selectedWorker.photo
                    ? `${API_BASE_URL}${selectedWorker.photo}`
                    : undefined
                }
                sx={{ width: 100, height: 100, boxShadow: 2 }}
              >
                {selectedWorker.name ? selectedWorker.name.charAt(0) : ""}
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {selectedWorker.name}
              </Typography>
              <Typography variant="body2">
                Category: {selectedWorker.worker_category || "-"}
              </Typography>
              <Typography variant="body2">
                Phone No: {selectedWorker.phone || "-"}
              </Typography>
              <Typography variant="body2">
                Address: {selectedWorker.address || "-"}
              </Typography>
            </Stack>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Project Dialog */}
      <Dialog
        open={openEditDialog}
        onClose={handleCloseEditDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700 }}>✏️ Edit Project</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Project Name"
              name="name"
              fullWidth
              value={editForm.name}
              onChange={handleEditChange}
              InputLabelProps={{ style: { fontWeight: 700 } }}
            />
            <TextField
              label="Location"
              name="location"
              fullWidth
              value={editForm.location}
              onChange={handleEditChange}
              InputLabelProps={{ style: { fontWeight: 700 } }}
            />
            <Stack direction={isMobile ? "column" : "row"} spacing={2}>
              <TextField
                label="Start Date"
                name="start_date"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true, style: { fontWeight: 700 } }}
                value={editForm.start_date}
                onChange={handleEditChange}
              />
              <TextField
                label="Target Date"
                name="target_date"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true, style: { fontWeight: 700 } }}
                value={editForm.target_date}
                onChange={handleEditChange}
              />
            </Stack>

            <Autocomplete
              multiple
              options={workers}
              getOptionLabel={(option) => option.name || ""}
              value={editForm.employees}
              onChange={handleEmployeesChange}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              renderOption={(props, option) => (
                <Box
                  component="li"
                  {...props}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <Avatar
                    src={
                      option.photo
                        ? `${API_BASE_URL}${option.photo}`
                        : undefined
                    }
                  />
                  {option.name}
                </Box>
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    label={option.name}
                    {...getTagProps({ index })}
                    key={option.id}
                    avatar={
                      <Avatar
                        src={
                          option.photo
                            ? `${API_BASE_URL}${option.photo}`
                            : undefined
                        }
                      />
                    }
                  />
                ))
              }
              renderInput={(params) => (
                <TextField {...params} placeholder="Select Employees" />
              )}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveEdit}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TrackProjectProgress;
