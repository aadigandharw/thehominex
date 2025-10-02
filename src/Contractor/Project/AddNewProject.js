import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  IconButton,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Box,
} from "@mui/material";
import { Add, Delete, Edit, Print } from "@mui/icons-material";

const AddNewProject = ({ onSave }) => {
  const [project, setProject] = useState({
    name: "",
    startDate: "",
    endDate: "",
    location: "",
    employees: [],
    tasks: [],
  });

  const [employeeName, setEmployeeName] = useState("");
  const [taskForm, setTaskForm] = useState({
    task: "",
    assignedTo: "",
    startDate: "",
    endDate: "",
    progress: 0,
    status: "Pending",
    remarks: "",
  });

  const handleProjectChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  const handleAddEmployee = () => {
    if (!employeeName.trim()) return;
    const newEmployees = employeeName
      .split(",")
      .map((e) => e.trim())
      .filter((e) => e);
    setProject({ ...project, employees: [...project.employees, ...newEmployees] });
    setEmployeeName("");
  };

  const handleRemoveEmployee = (index) => {
    const updated = [...project.employees];
    updated.splice(index, 1);
    setProject({ ...project, employees: updated });
  };

  const handleTaskChange = (e) => {
    setTaskForm({ ...taskForm, [e.target.name]: e.target.value });
  };

  const handleAddTask = () => {
    if (!taskForm.task || !taskForm.assignedTo) return alert("Task & Assigned To required");
    const assignedArray = taskForm.assignedTo
      .split(",")
      .map((e) => e.trim())
      .filter((e) => e);
    setProject({
      ...project,
      tasks: [...project.tasks, { ...taskForm, assignedTo: assignedArray, id: Date.now() }],
    });
    setTaskForm({ task: "", assignedTo: "", startDate: "", endDate: "", progress: 0, status: "Pending", remarks: "" });
  };

  const handleRemoveTask = (id) => setProject({ ...project, tasks: project.tasks.filter((t) => t.id !== id) });

  const handleEditTask = (id) => {
    const taskToEdit = project.tasks.find((t) => t.id === id);
    if (!taskToEdit) return;
    setTaskForm({ ...taskToEdit, assignedTo: taskToEdit.assignedTo.join(", ") });
    setProject({ ...project, tasks: project.tasks.filter((t) => t.id !== id) });
  };

  const handlePrintTask = (id) => {
    const task = project.tasks.find((t) => t.id === id);
    if (!task) return;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html><head><title>${task.task}</title></head>
      <body style="font-family: Arial, sans-serif; padding:20px;">
        <h2>${task.task}</h2>
        <p><b>Assigned To:</b> ${task.assignedTo.join(", ")}</p>
        <p><b>Start:</b> ${task.startDate}</p>
        <p><b>End:</b> ${task.endDate}</p>
        <p><b>Status:</b> ${task.status}</p>
        <p><b>Progress:</b> ${task.progress}%</p>
        <p><b>Remarks:</b> ${task.remarks}</p>
      </body></html>`);
    printWindow.document.close();
    printWindow.print();
  };

  const handleSaveProject = () => {
    if (!project.name || !project.startDate || !project.endDate) return alert("Fill required fields!");
    onSave && onSave({ ...project, id: Date.now() });
    alert("Project saved successfully!");
    setProject({ name: "", startDate: "", endDate: "", location: "", employees: [], tasks: [] });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 12, mb: 6 }} style={{marginTop:120 , marginBottom:120}}>
      <Paper sx={{ p: 4, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
          ➕ Add New Project
        </Typography>

        {/* Project Info */}
        <Stack spacing={2} sx={{ mb: 4 }}>
          <TextField label="Project Name" name="name" fullWidth value={project.name} onChange={handleProjectChange} />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField label="Start Date" name="startDate" type="date" InputLabelProps={{ shrink: true }} value={project.startDate} onChange={handleProjectChange} fullWidth />
            <TextField label="End Date" name="endDate" type="date" InputLabelProps={{ shrink: true }} value={project.endDate} onChange={handleProjectChange} fullWidth />
          </Stack>
          <TextField label="Location" name="location" fullWidth value={project.location} onChange={handleProjectChange} />
        </Stack>

        {/* Employees */}
        <Paper sx={{ p: 2, mb: 4, borderRadius: 2, backgroundColor: "#f3f6fd" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>👷 Employees</Typography>
          <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
            <TextField label="Employee Names (comma separated)" fullWidth value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} />
            <Button variant="contained" onClick={handleAddEmployee}>Add</Button>
          </Stack>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {project.employees.map((emp, i) => (
              <Chip key={i} label={emp} color="primary" onDelete={() => handleRemoveEmployee(i)} sx={{ mb: 1 }} />
            ))}
          </Stack>
        </Paper>

        {/* Tasks */}
        <Paper sx={{ p: 2, mb: 4, borderRadius: 2, backgroundColor: "#fdf8f3" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>📋 Tasks</Typography>
          <Stack spacing={2} sx={{ mb: 2 }}>
            <TextField label="Task Name" name="task" fullWidth value={taskForm.task} onChange={handleTaskChange} />
            <TextField label="Assigned To (comma separated)" name="assignedTo" fullWidth value={taskForm.assignedTo} onChange={handleTaskChange} />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField label="Start Date" name="startDate" type="date" InputLabelProps={{ shrink: true }} value={taskForm.startDate} onChange={handleTaskChange} fullWidth />
              <TextField label="End Date" name="endDate" type="date" InputLabelProps={{ shrink: true }} value={taskForm.endDate} onChange={handleTaskChange} fullWidth />
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField label="Progress (%)" name="progress" type="number" value={taskForm.progress} onChange={handleTaskChange} fullWidth />
              <TextField label="Status" name="status" value={taskForm.status} onChange={handleTaskChange} fullWidth />
            </Stack>
            <TextField label="Remarks" name="remarks" value={taskForm.remarks} onChange={handleTaskChange} fullWidth multiline rows={2} />
            <Button variant="outlined" startIcon={<Add />} onClick={handleAddTask}>Add Task</Button>
          </Stack>

          {/* Task Table */}
          <Box sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead sx={{ backgroundColor: "#e0e0e0" }}>
                <TableRow>
                  <TableCell>Task</TableCell>
                  <TableCell>Assigned To</TableCell>
                  <TableCell>Start</TableCell>
                  <TableCell>End</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Progress</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {project.tasks.map((task, idx) => (
                  <TableRow key={task.id} sx={{ backgroundColor: idx % 2 === 0 ? "#fff" : "#f9f9f9" }}>
                    <TableCell>{task.task}</TableCell>
                    <TableCell>{task.assignedTo.join(", ")}</TableCell>
                    <TableCell>{task.startDate}</TableCell>
                    <TableCell>{task.endDate}</TableCell>
                    <TableCell>{task.status}</TableCell>
                    <TableCell>{task.progress}%</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton color="primary" onClick={() => handleEditTask(task.id)}><Edit /></IconButton>
                        <IconButton color="error" onClick={() => handleRemoveTask(task.id)}><Delete /></IconButton>
                        <IconButton color="secondary" onClick={() => handlePrintTask(task.id)}><Print /></IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Paper>

        <Button variant="contained" color="primary" fullWidth sx={{ py: 1.5 }} onClick={handleSaveProject}>
          💾 Save Project
        </Button>
      </Paper>
    </Container>
  );
};

export default AddNewProject;
