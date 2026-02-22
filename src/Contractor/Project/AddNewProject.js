import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  Chip,
  Avatar,
  Box,
  CircularProgress,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import { Save } from "@mui/icons-material";
import { getWorkers, createProject } from "../../Service/Service"; // API functions
import { toast } from "react-toastify"; // optional for better messages
import { useNavigate } from "react-router-dom";

// const API_BASE_URL = "http://127.0.0.1:8000"; // adjust if different
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const AddNewProject = ({ onSaved }) => {
  const [project, setProject] = useState({
    name: "",
    start_date: "",
    target_date: "",
    location: "",
    employees: [], // selected workers
  });

  const [workers, setWorkers] = useState([]);
  const [loadingWorkers, setLoadingWorkers] = useState(false);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("hominexAccessToken");

  // Fetch workers
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        setLoadingWorkers(true);
        const data = await getWorkers(token);
        setWorkers(data || []);
      } catch (err) {
        console.error("Failed to fetch workers:", err);
        toast.error(err.error || "Failed to fetch workers");
      } finally {
        setLoadingWorkers(false);
      }
    };
    fetchWorkers();
  }, [token]);

  const handleProjectChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleEmployeesChange = (event, value) => {
    setProject({ ...project, employees: value });
  };

  const handleRemoveEmployeeChip = (workerId) => {
    setProject({
      ...project,
      employees: project.employees.filter((w) => w.id !== workerId),
    });
  };

  const handleSaveProject = async () => {
    if (
      !project.name ||
      !project.start_date ||
      !project.target_date ||
      !project.location
    ) {
      return toast.warning("Please fill all required fields");
    }

    // ✅ Only send employee IDs
    const payload = {
      name: project.name,
      start_date: project.start_date,
      target_date: project.target_date,
      location: project.location,
      employees_ids: project.employees.map((w) => w.id), // <-- fix
    };

    try {
      setSaving(true);
      const data = await createProject(payload, token); // service function
      toast.success("Project saved successfully!");
      setProject({
        name: "",
        start_date: "",
        target_date: "",
        location: "",
        employees: [],
      });
      onSaved && onSaved(data);
    } catch (err) {
      console.error(err);
      toast.error(err.error || "Failed to save project");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8, mb: 8 }}>
      <Paper
        sx={{ p: 4, borderRadius: 3, boxShadow: 3, backgroundColor: "#f8fbff" }}
      >
        <Typography
          variant="h5"
          gutterBottom
          sx={{ mb: 3, fontWeight: "bold" }}
        >
          ➕ Add New Project
        </Typography>

        <Stack spacing={2} sx={{ mb: 3 }}>
          <TextField
            label="Project Name"
            name="name"
            fullWidth
            value={project.name}
            onChange={handleProjectChange}
            required
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Start Date"
              name="start_date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={project.start_date}
              onChange={handleProjectChange}
              fullWidth
            />
            <TextField
              label="Target Date"
              name="target_date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={project.target_date}
              onChange={handleProjectChange}
              fullWidth
            />
          </Stack>
          <TextField
            label="Location"
            name="location"
            fullWidth
            value={project.location}
            onChange={handleProjectChange}
            required
          />
        </Stack>

        {/* Employees Autocomplete */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
            👷 Select Employees
          </Typography>
          <Autocomplete
            multiple
            options={workers}
            getOptionLabel={(option) => option.name || ""}
            value={project.employees}
            onChange={handleEmployeesChange}
            loading={loadingWorkers}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            noOptionsText="No Option. Please Add Employee Details"
            renderOption={(props, option) => (
              <Box
                component="li"
                {...props}
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <Avatar
                  src={
                    option.photo ? `${API_BASE_URL}${option.photo}` : undefined
                  }
                  alt={option.name}
                  sx={{ width: 36, height: 36 }}
                >
                  {option.name ? option.name.charAt(0).toUpperCase() : ""}
                </Avatar>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {option.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary" }}
                  >
                    {option.worker_category || "-"}
                  </Typography>
                </Box>
              </Box>
            )}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  label={option.name}
                  avatar={
                    <Avatar
                      src={
                        option.photo
                          ? `${API_BASE_URL}${option.photo}`
                          : undefined
                      }
                      alt={option.name}
                      sx={{ width: 24, height: 24 }}
                    >
                      {option.name ? option.name.charAt(0).toUpperCase() : ""}
                    </Avatar>
                  }
                  {...getTagProps({ index })}
                  key={option.id}
                />
              ))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={
                  loadingWorkers
                    ? "Loading workers..."
                    : "Search by name / category"
                }
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loadingWorkers ? (
                        <CircularProgress color="inherit" size={18} />
                      ) : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
            sx={{ "& .MuiAutocomplete-listbox": { maxHeight: 260 } }}
            filterOptions={(options, state) => {
              const input = (state.inputValue || "").toLowerCase().trim();
              if (!input) return options;
              return options.filter((o) => {
                const nameMatch = (o.name || "").toLowerCase().includes(input);
                const catMatch = (o.worker_category || "")
                  .toLowerCase()
                  .includes(input);
                return nameMatch || catMatch;
              });
            }}
          />
        </Box>

        {/* Selected employees preview */}
        {project.employees.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Selected Employees:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {project.employees.map((w) => (
                <Chip
                  key={w.id}
                  avatar={
                    <Avatar
                      src={w.photo ? `${API_BASE_URL}${w.photo}` : undefined}
                    >
                      {w.name ? w.name.charAt(0).toUpperCase() : ""}
                    </Avatar>
                  }
                  label={`${w.name} • ${w.worker_category || "-"}`}
                  onDelete={() => handleRemoveEmployeeChip(w.id)}
                  sx={{ mb: 1 }}
                />
              ))}
            </Stack>
          </Box>
        )}

        <Button
          variant="contained"
          startIcon={<Save />}
          fullWidth
          disabled={saving}
          sx={{
            py: 1.4,
            backgroundColor: "#0a0f2c",
            "&:hover": { backgroundColor: "#141933" },
          }}
          onClick={handleSaveProject}
        >
          💾 {saving ? "Saving..." : "Save Project"}
        </Button>
      </Paper>

      <Paper
        elevation={6}
        sx={{
          mt: 4,
          p: { xs: 3, sm: 1 },
          borderRadius: 3,
          textAlign: "center",
          background: "#141933",
          color: "#fff",
          cursor: "pointer",
          "&:hover": {
            transform: "scale(1.02)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            transition: "0.3s ease-in-out",
          },
        }}
        onClick={() => navigate("/contractor/project-track")} // navigate to Track Project page
      >
        <Stack spacing={2} alignItems="center">
          {/* <Button
            variant="contained"
            sx={{
              backgroundColor: "#141933",
              color: "#fff",
              fontWeight: "bold",
              mt: 1,
              "&:hover": { backgroundColor: "#141933" },
            }}
          > */}
          <b>Track Your Project</b>
          {/* </Button> */}
        </Stack>
      </Paper>

       <Paper
        elevation={6}
        sx={{
          mt: 4,
          p: { xs: 3, sm: 1 },
          borderRadius: 3,
          textAlign: "center",
          background: "#141933",
          color: "#fff",
          cursor: "pointer",
          "&:hover": {
            transform: "scale(1.02)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            transition: "0.3s ease-in-out",
          },
        }}
        onClick={() => navigate("/contractor/workers")} // navigate to Track Project page
      >
        <Stack spacing={2} alignItems="center">
          {/* <Button
            variant="contained"
            sx={{
              backgroundColor: "#141933",
              color: "#fff",
              fontWeight: "bold",
              mt: 1,
              "&:hover": { backgroundColor: "#141933" },
            }}
          > */}
            <b>Add Employees</b>
          {/* </Button> */}
        </Stack>
      </Paper>
    </Container>
  );
};

export default AddNewProject;
