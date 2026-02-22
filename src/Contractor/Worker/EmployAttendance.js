// src/pages/contractor/Attendance.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Stack,
  useMediaQuery,
  Autocomplete,
  Switch,
  FormControlLabel,
  Avatar,
  Snackbar,
  Alert,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import {
  getProjects,
  getProject,
  getWorkers,
  createAttendance,
} from "../../Service/Service";

// const API_BASE_URL = "http://127.0.0.1:8000";
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const Attendance = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [mode, setMode] = useState("project");
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeAttendance, setEmployeeAttendance] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [categoryRates, setCategoryRates] = useState({
    Labour: 1000,
    Mistri: 1500,
  });

  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const token = localStorage.getItem("hominexAccessToken");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const proj = await getProjects(token);
        setProjects(proj);
        const wkrs = await getWorkers(token);
        setWorkers(wkrs);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [token]);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      if (!selectedProject) return setEmployeeAttendance([]);
      try {
        const projectDetail = await getProject(selectedProject.id, token);
        setEmployeeAttendance(
          projectDetail.employees.map((emp) => ({
            ...emp,
            attendanceType: "Present",
            overtime: 0,
            dailyRate: categoryRates[emp.worker_category],
            advance: 0,
            remark: "",
          }))
        );
      } catch (err) {
        console.error(err);
      }
    };
    if (mode === "project") fetchProjectDetails();
    else if (mode === "employee" && selectedEmployee) {
      setEmployeeAttendance([
        {
          ...selectedEmployee,
          attendanceType: "Present",
          overtime: 0,
          dailyRate: categoryRates[selectedEmployee.worker_category],
          advance: 0,
          remark: "",
        },
      ]);
    }
  }, [selectedProject, selectedEmployee, mode, categoryRates, token]);

  const handleChange = (index, field, value) => {
    const temp = [...employeeAttendance];
    temp[index][field] = ["overtime", "dailyRate", "advance"].includes(field)
      ? Number(value) || 0
      : value;
    setEmployeeAttendance(temp);
  };

  const handleBulkUpdate = (type) =>
    setEmployeeAttendance((prev) =>
      prev.map((emp) => ({ ...emp, attendanceType: type }))
    );

  const handleCategoryRateChange = (category, value) => {
    const rate = Number(value) || 0;
    setCategoryRates((prev) => ({ ...prev, [category]: rate }));
    setEmployeeAttendance((prev) =>
      prev.map((emp) =>
        emp.worker_category === category ? { ...emp, dailyRate: rate } : emp
      )
    );
  };

  const calculateEarning = (emp) => {
    let factor = 0;
    if (emp.attendanceType === "Present") factor = 1;
    else if (emp.attendanceType === "Half Day") factor = 0.5;
    return emp.dailyRate * factor + emp.overtime;
  };

  const handleToastClose = () => {
    setToastOpen(false);
  };

  const handleSaveAll = async () => {
    if (!date) return alert("Select date!");
    try {
      for (const emp of employeeAttendance) {
        const payload = {
          employee: emp.id,
          date,
          attendance_type: emp.attendanceType,
          daily_rate: emp.dailyRate,
          overtime: emp.overtime,
          advance: emp.advance,
          earning: calculateEarning(emp), // DailyRate*factor + Overtime only
          remark: emp.remark,
          project: selectedProject?.id || null,
        };
        await createAttendance(payload, token);
      }

      // ✅ Show Hominex-style toast
      setToastMessage("Attendance saved successfully ✅");
      setToastOpen(true);

      // ✅ Reset form fields
      setSelectedProject(null);
      setSelectedEmployee(null);
      setEmployeeAttendance([]);
      setDate(new Date().toISOString().split("T")[0]);

    } catch (err) {
      console.error(err);
      setToastMessage("Failed to save attendance ❌");
      setToastOpen(true);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 10 }}>
      <Typography
        variant={isMobile ? "h6" : "h4"}
        sx={{ fontWeight: 700, mb: 2, textAlign: "center" }}
      >
        📋 Employee Attendance & Payment
      </Typography>

      <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }}>
        <FormControlLabel
          control={
            <Switch
              checked={mode === "employee"}
              onChange={() => {
                setMode(mode === "project" ? "employee" : "project");
                setSelectedProject(null);
                setSelectedEmployee(null);
              }}
            />
          }
          label={mode === "employee" ? "Employee Based" : "Project Based"}
        />
      </Paper>

      <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }}>
        <Stack direction={isMobile ? "column" : "row"} spacing={2}>
          {mode === "project" ? (
            <FormControl fullWidth>
              <InputLabel>Project</InputLabel>
              <Select
                value={selectedProject?.id || ""}
                onChange={(e) => {
                  const proj = projects.find(
                    (p) => p.id === parseInt(e.target.value)
                  );
                  setSelectedProject(proj);
                }}
              >
                <MenuItem value="">-- Select Project --</MenuItem>
                {projects.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ) : (
            <Autocomplete
              options={workers}
              getOptionLabel={(option) => option.name}
              value={selectedEmployee}
              onChange={(e, val) => setSelectedEmployee(val)}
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
                    sx={{ width: 30, height: 30 }}
                  >
                    {option.name ? option.name.charAt(0) : ""}
                  </Avatar>
                  {option.name}
                </Box>
              )}
              renderInput={(params) => (
                <TextField {...params} label="Search Employee" fullWidth />
              )}
            />
          )}
          <TextField
            type="date"
            label="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
        </Stack>
      </Paper>

      <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }}>
        <Typography sx={{ fontWeight: 700, mb: 1 }} >
          Set Category Rates
        </Typography>
        <Stack direction={isMobile ? "column" : "row"} spacing={2}>
          {["Labour", "Mistri"].map((cat) => (
            <TextField
              key={cat}
              label={`${cat} Daily Rate (₹)`}
              type="number"
              size="small"
              value={categoryRates[cat]}
              onChange={(e) => handleCategoryRateChange(cat, e.target.value)}
              fullWidth
            />
          ))}
        </Stack>
      </Paper>

      {employeeAttendance.length > 0 && (
        <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }}>
          <Stack
            direction={isMobile ? "column" : "row"}
            spacing={1}
            flexWrap="wrap"
          >
            <Button
              variant="contained"
              color="success"
              onClick={() => handleBulkUpdate("Present")}
            >
              ✅ Mark All Present
            </Button>
            <Button
              variant="contained"
              color="warning"
              onClick={() => handleBulkUpdate("Half Day")}
            >
              🕐 Mark All Half Day
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => handleBulkUpdate("Absent")}
            >
              ❌ Mark All Absent
            </Button>
            <Button
              variant="contained"
              color="info"
              onClick={() => handleBulkUpdate("Holiday")}
            >
              🌴 Mark All Holiday
            </Button>
          </Stack>
        </Paper>
      )}

      {employeeAttendance.length > 0 && (
        <Box sx={{ overflowX: "auto", mb: 10 }}>
          <Table size={isMobile ? "small" : "medium"}>
            <TableHead sx={{ backgroundColor: "#f2f7ff" }}>
              <TableRow>
                {[
                  "Profile",
                  "Employee",
                  "Category",
                  "Attendance",
                  "Overtime (₹)",
                  "Daily Rate (₹)",
                  "Advance (₹)",
                  "Remark",
                  "Earning (₹)",
                ].map((h) => (
                  <TableCell key={h} sx={{ fontWeight: 700, minWidth: 100 }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {employeeAttendance.map((emp, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar
                        src={
                          emp.photo ? `${API_BASE_URL}${emp.photo}` : undefined
                        }
                        sx={{ width: 40, height: 40 }}
                      ></Avatar>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      {emp.name}
                    </Stack>
                  </TableCell>
                  <TableCell>{emp.worker_category}</TableCell>
                  <TableCell>
                    <Select
                      fullWidth
                      size="small"
                      value={emp.attendanceType}
                      onChange={(e) =>
                        handleChange(i, "attendanceType", e.target.value)
                      }
                    >
                      {["Present", "Half Day", "Absent", "Holiday"].map((a) => (
                        <MenuItem key={a} value={a}>
                          {a}
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      size="small"
                      value={emp.overtime}
                      onChange={(e) =>
                        handleChange(i, "overtime", e.target.value)
                      }
                      inputProps={{ min: 0 }}
                      fullWidth
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      size="small"
                      value={emp.dailyRate}
                      onChange={(e) =>
                        handleChange(i, "dailyRate", e.target.value)
                      }
                      inputProps={{ min: 0 }}
                      fullWidth
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      size="small"
                      value={emp.advance}
                      onChange={(e) =>
                        handleChange(i, "advance", e.target.value)
                      }
                      inputProps={{ min: 0 }}
                      fullWidth
                    />
                  </TableCell>
                  <TableCell>
                    <TextField
                      size="small"
                      value={emp.remark}
                      onChange={(e) =>
                        handleChange(i, "remark", e.target.value)
                      }
                      fullWidth
                    />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "green" }}>
                    ₹{calculateEarning(emp)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      )}

      {employeeAttendance.length > 0 && (
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            p: 1.5,
            bgcolor: "#fff",
            boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
            zIndex: 1000,
          }}
        >
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ fontSize: 14, py: 0.5 }}
            startIcon={<DoneAllIcon />}
            onClick={handleSaveAll}
          >
            💾 Save Attendance & Earnings
          </Button>
        </Box>
      )}

      {/* Hominex-style Toast */}
      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={handleToastClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleToastClose}
          severity="success"
          sx={{ width: "100%", bgcolor: "#0a0f2c", color: "#f2f7ff" }}
        >
          {toastMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Attendance;
