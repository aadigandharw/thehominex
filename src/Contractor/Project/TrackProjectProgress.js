// src/pages/contractor/TrackProjectProgress.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Stack,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Box,
  LinearProgress,
} from "@mui/material";
import { Edit, Delete, Print } from "@mui/icons-material";

// Dummy projects & tasks
const projects = [
  { id: 1, name: "Highway Construction" },
  { id: 2, name: "Bridge Project" },
];

const initialTasks = [
  {
    id: 1,
    projectId: 1,
    task: "Earthwork",
    assignedTo: "Ramesh",
    startDate: "2025-09-01",
    endDate: "2025-09-10",
    progress: 50,
    remarks: "Halfway done",
    status: "In Progress",
  },
  {
    id: 2,
    projectId: 1,
    task: "Foundation",
    assignedTo: "Suresh",
    startDate: "2025-09-05",
    endDate: "2025-09-15",
    progress: 20,
    remarks: "Materials delayed",
    status: "Pending",
  },
  {
    id: 3,
    projectId: 2,
    task: "Piling",
    assignedTo: "Anil",
    startDate: "2025-09-01",
    endDate: "2025-09-12",
    progress: 100,
    remarks: "Completed successfully",
    status: "Completed",
  },
];

const TrackProjectProgress = () => {
  const [selectedProject, setSelectedProject] = useState("");
  const [tasks, setTasks] = useState(initialTasks);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editTaskId, setEditTaskId] = useState(null);
  const [form, setForm] = useState({
    task: "",
    assignedTo: "",
    startDate: "",
    endDate: "",
    progress: 0,
    remarks: "",
    status: "Pending",
  });

  // Filter tasks by project
  useEffect(() => {
    if (selectedProject) {
      setFilteredTasks(
        tasks.filter((t) => t.projectId === parseInt(selectedProject))
      );
    } else {
      setFilteredTasks(tasks);
    }
  }, [selectedProject, tasks]);

  // Overall project progress
  const overallProgress = filteredTasks.length
    ? Math.round(
        filteredTasks.reduce((acc, t) => acc + t.progress, 0) /
          filteredTasks.length
      )
    : 0;

  // Dialog handlers
  const handleOpenDialog = (task = null) => {
    if (task) {
      setEditTaskId(task.id);
      setForm(task);
    } else {
      setEditTaskId(null);
      setForm({
        task: "",
        assignedTo: "",
        startDate: "",
        endDate: "",
        progress: 0,
        remarks: "",
        status: "Pending",
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditTaskId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSave = () => {
    if (!form.task || !form.assignedTo || !form.startDate || !form.endDate) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    if (editTaskId) {
      setTasks(
        tasks.map((t) =>
          t.id === editTaskId
            ? { ...form, id: editTaskId, projectId: parseInt(selectedProject) }
            : t
        )
      );
    } else {
      setTasks([
        ...tasks,
        { ...form, id: Date.now(), projectId: parseInt(selectedProject) },
      ]);
    }
    handleCloseDialog();
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handlePrint = (task) => {
    const projectName =
      projects.find((p) => p.id === task.projectId)?.name || "-";
    const assignedEmployees = task.assignedTo ? task.assignedTo.split(",") : [];
    const serialNo = filteredTasks.findIndex((t) => t.id === task.id) + 1;

    const printContent = `
  <html>
    <head>
      <title>Task Details - ${task.task}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h2 { text-align: center; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #000; padding: 10px; text-align: left; }
        th { background-color: #f2f2f2; }
        td { background-color: #fff; }
        .progress-bar { height: 20px; background-color: #e0e0e0; border-radius: 5px; overflow: hidden; }
        .progress-fill { height: 100%; background-color: #4caf50; text-align: center; color: white; line-height: 20px; }
      </style>
    </head>
    <body>
      <h2>📋 Task Details</h2>
      <table>
        <tbody>
          <tr><th>Serial No</th><td>${serialNo}</td></tr>
          <tr><th>Project</th><td>${projectName}</td></tr>
          <tr><th>Task</th><td>${task.task}</td></tr>
          <tr><th>Assigned Employees (${assignedEmployees.length})</th>
            <td>${assignedEmployees.join(", ") || "-"}</td>
          </tr>
          <tr><th>Start Date</th><td>${task.startDate}</td></tr>
          <tr><th>End Date</th><td>${task.endDate}</td></tr>
          <tr><th>Progress</th>
            <td>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${
                  task.progress
                }%;"></div>
              </div>
              ${task.progress}%
            </td>
          </tr>
          <tr><th>Status</th><td>${task.status}</td></tr>
          <tr><th>Remarks</th><td>${task.remarks || "-"}</td></tr>
        </tbody>
      </table>
    </body>
  </html>
  `;

    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 10, mb: 12 }} style={{ marginTop: 120 , marginBottom:120 }}>
      <Typography variant="h4" gutterBottom>
        🚧 Track Project Progress
      </Typography>

      {/* Project Selection */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Select Project</InputLabel>
        <Select
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
        >
          <MenuItem value="">All Projects</MenuItem>
          {projects.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Overall Progress */}
      {selectedProject && (
        <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
          <Typography variant="subtitle1">
            Overall Progress: {overallProgress}%
          </Typography>
          <LinearProgress
            variant="determinate"
            value={overallProgress}
            sx={{ mt: 1 }}
          />
        </Paper>
      )}

      {/* Add Task Button */}
      {selectedProject && (
        <Button
          variant="contained"
          color="primary"
          sx={{ mb: 2 }}
          onClick={() => handleOpenDialog()}
        >
          + Add Task
        </Button>
      )}

      {/* Task Table */}
      <TableContainer
        component={Paper}
        sx={{ maxHeight: "65vh", overflow: "auto" }}
      >
        <Box sx={{ minWidth: 900 }}>
          <Table
            stickyHeader
            size="small"
            sx={{ "& th, & td": { textAlign: "center", whiteSpace: "nowrap" } }}
          >
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>Serial No</b>
                </TableCell>
                <TableCell>
                  <b>Task</b>
                </TableCell>
                <TableCell>
                  <b>Assigned To</b>
                </TableCell>
                <TableCell>
                  <b>No. of Employees</b>
                </TableCell>{" "}
                {/* New Column */}
                <TableCell>
                  <b>Start Date</b>
                </TableCell>
                <TableCell>
                  <b>End Date</b>
                </TableCell>
                <TableCell>
                  <b>Progress</b>
                </TableCell>
                <TableCell>
                  <b>Status</b>
                </TableCell>
                <TableCell>
                  <b>Remarks</b>
                </TableCell>
                <TableCell
                  sx={{
                    position: "sticky",
                    right: 0,
                    backgroundColor: "#f0f0f0", // light blue
                    zIndex: 2, // thoda zIndex jyada rakhna header ke liye
                    // fontWeight: "bold",
                  }}
                >
                  <b>Action</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredTasks.map((task, index) => (
                <TableRow
                  key={task.id}
                  sx={{ backgroundColor: index % 2 === 0 ? "#fafafa" : "#fff" }}
                >
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{task.task}</TableCell>
                  <TableCell>{task.assignedTo}</TableCell>
                  <TableCell>
                    {task.assignedTo ? task.assignedTo.split(",").length : 0}{" "}
                    {/* Counting employees */}
                  </TableCell>
                  <TableCell>{task.startDate}</TableCell>
                  <TableCell>{task.endDate}</TableCell>
                  <TableCell>
                    <LinearProgress
                      variant="determinate"
                      value={task.progress}
                      sx={{ height: 10, borderRadius: 5 }}
                    />
                    <Typography variant="caption">{task.progress}%</Typography>
                  </TableCell>
                  <TableCell>{task.status}</TableCell>
                  <TableCell>{task.remarks}</TableCell>
                  <TableCell
                    sx={{
                      position: "sticky",
                      right: 0,
                      backgroundColor: "#f0f0f0",
                      zIndex: 1,
                    }}
                  >
                    <Stack direction="row" spacing={1} justifyContent="center">
                      <IconButton
                        color="primary"
                        size="small"
                        onClick={() => handleOpenDialog(task)}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleDelete(task.id)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="secondary"
                        size="small"
                        onClick={() => handlePrint(task)}
                      >
                        <Print fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </TableContainer>

      {/* Add/Edit Task Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>{editTaskId ? "Edit Task" : "Add Task"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Task Name"
              name="task"
              fullWidth
              value={form.task}
              onChange={handleChange}
            />
            <TextField
              label="Assigned To"
              name="assignedTo"
              fullWidth
              value={form.assignedTo}
              onChange={handleChange}
            />
            <TextField
              label="Start Date"
              name="startDate"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={form.startDate}
              onChange={handleChange}
            />
            <TextField
              label="End Date"
              name="endDate"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={form.endDate}
              onChange={handleChange}
            />
            <TextField
              label="Progress (%)"
              name="progress"
              type="number"
              fullWidth
              value={form.progress}
              onChange={handleChange}
            />
            <TextField
              label="Status"
              name="status"
              fullWidth
              value={form.status}
              onChange={handleChange}
            />
            <TextField
              label="Remarks"
              name="remarks"
              fullWidth
              value={form.remarks}
              onChange={handleChange}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={handleSave}>
            {editTaskId ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TrackProjectProgress;
