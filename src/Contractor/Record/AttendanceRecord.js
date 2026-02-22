// src/pages/contractor/AttendanceRecord.jsx
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar,
  Box,
  CircularProgress,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Visibility, Article } from "@mui/icons-material";

// ⭐ Import attendance services
import {
  getAttendance,
  PartialupdateAttendance,
  deleteAttendance,
} from "../../Service/Service";

// const API_BASE_URL = "http://127.0.0.1:8000";
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const AttendanceRecord = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewOpen, setViewOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeHistory, setEmployeeHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Edit states
  const [editOpen, setEditOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editAttendance, setEditAttendance] = useState("");
  const [editOvertime, setEditOvertime] = useState(0);
  const [editAdvance, setEditAdvance] = useState(0);
  const [editEarning, setEditEarning] = useState(0);
  const [editRemark, setEditRemark] = useState("");


  const token = localStorage.getItem("hominexAccessToken");

  // --------------------------------------------------------------------
  // LOAD ALL ATTENDANCE DATA (from service.js)
  // --------------------------------------------------------------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAttendance(token);

        const employeeMap = {};

        data.forEach((record) => {
          const empId = record.employee;

          if (!employeeMap[empId]) {
            employeeMap[empId] = {
              employee_id: empId,
              name: record.employee_details?.name || "N/A",
              worker_category: record.employee_details?.category || "N/A",
              photo:
                record.employee_details?.photo || "/media/default-avatar.png",
              total_days: 0,
              present_days: 0,
              half_days: 0,
              absent_days: 0,
              total_overtime: 0,
              total_advance: 0,
              total_earning: 0,
              history: [],
            };
          }

          const emp = employeeMap[empId];

          emp.total_days += 1;
          if (record.attendance_type === "Present") emp.present_days += 1;
          else if (record.attendance_type === "Half Day") emp.half_days += 1;
          else if (record.attendance_type === "Absent") emp.absent_days += 1;

          emp.total_overtime += record.overtime || 0;
          emp.total_advance += record.advance || 0;
          emp.total_earning += record.earning || 0;

          emp.history.push({
            id: record.id,
            date: record.date,
            attendance_type: record.attendance_type,
            overtime: record.overtime,
            advance: record.advance,
            earning: record.earning,
            remark: record.remark,
          });
        });

        setSummary(Object.values(employeeMap));
      } catch (err) {
        console.error("Error loading attendance:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  // --------------------------------------------------------------------
  // VIEW & HISTORY HANDLERS
  // --------------------------------------------------------------------
  const handleViewOpen = (emp) => {
    setSelectedEmployee(emp);
    setViewOpen(true);
  };

  const handleHistoryOpen = (emp) => {
    setSelectedEmployee(emp);
    setEmployeeHistory(emp.history || []);
    setHistoryOpen(true);
  };

  const handleViewClose = () => setViewOpen(false);
  const handleHistoryClose = () => {
    setHistoryOpen(false);
    setEmployeeHistory([]);
    setSelectedEmployee(null);
  };

  // --------------------------------------------------------------------
  // EDIT HANDLERS
  // --------------------------------------------------------------------
  const handleEdit = (record, index) => {
    setEditingRecord(record);
    setEditingIndex(index);
    setEditAttendance(record.attendance_type);
    setEditOvertime(record.overtime);
    setEditAdvance(record.advance);
    setEditEarning(record.earning);
    setEditRemark(record.remark || "");
    setEditOpen(true);
  };


  const handleEditSave = async () => {
    if (!editingRecord) return;

    const updated = {
      attendance_type: editAttendance,
      overtime: parseFloat(editOvertime),
      advance: parseFloat(editAdvance),
      earning: parseFloat(editEarning),
      remark: editRemark,   // ⭐ NEW
    };

    try {
      await PartialupdateAttendance(editingRecord.id, updated, token);

      const updatedHistory = [...employeeHistory];
      updatedHistory[editingIndex] = { ...editingRecord, ...updated };
      setEmployeeHistory(updatedHistory);

      setEditOpen(false);
    } catch (err) {
      console.error("Error updating:", err);
    }
  };

  // --------------------------------------------------------------------
  // DELETE HANDLER
  // --------------------------------------------------------------------
  const handleDelete = async (record, index) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;

    try {
      await deleteAttendance(record.id, token);

      const updated = [...employeeHistory];
      updated.splice(index, 1);
      setEmployeeHistory(updated);
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // --------------------------------------------------------------------
  // PRINT
  // --------------------------------------------------------------------
  const handlePrint = () => {
    if (!selectedEmployee) return;

    const printContent = document.getElementById(
      "historyPrintSection"
    ).innerHTML;

    const newWin = window.open("", "_blank", "width=900,height=700");
    newWin.document.write(`
      <html>
        <head>
          <title>Attendance History - ${selectedEmployee.name}</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #000; padding: 8px; text-align: center; }
            th { background-color: #f2f2f2; }
            body { font-family: Arial; margin: 20px; }
            .action-col { display: none !important; }
          </style>
        </head>
        <body>
          <h2 style="text-align:center">Attendance History - ${selectedEmployee.name}</h2>
          ${printContent}
        </body>
      </html>
    `);

    newWin.document.close();
    newWin.print();
  };

  // --------------------------------------------------------------------
  // FILTER EMPLOYEES
  // --------------------------------------------------------------------
  const displayedEmployees = summary.filter((emp) => {
    return (
      emp.name.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === "" || emp.worker_category === categoryFilter)
    );
  });

  // --------------------------------------------------------------------
  // LOADING
  // --------------------------------------------------------------------
  if (loading)
    return (
      <Box
        sx={{
          display: "flex",
          height: "80vh",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );

  // --------------------------------------------------------------------
  // UI RENDER
  // --------------------------------------------------------------------
  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h5" gutterBottom>
        Employee Attendance Summary
      </Typography>

      {/* Search + Filter */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Search Employee"
          size="small"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            label="Category"
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Labour">Labour</MenuItem>
            <MenuItem value="Mistri">Mistri</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {/* Table */}
      <TableContainer component={Paper} sx={{ maxHeight: "75vh" }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell>
                <b>Photo</b>
              </TableCell>
              <TableCell>
                <b>Employee</b>
              </TableCell>
              <TableCell>
                <b>Category</b>
              </TableCell>
              <TableCell>
                <b>Total Days</b>
              </TableCell>
              <TableCell>
                <b>Present</b>
              </TableCell>
              <TableCell>
                <b>Half Day</b>
              </TableCell>
              <TableCell>
                <b>Absent</b>
              </TableCell>
              <TableCell>
                <b>Overtime (₹)</b>
              </TableCell>
              <TableCell>
                <b>Advance (₹)</b>
              </TableCell>
              <TableCell>
                <b>Total Earning (₹)</b>
              </TableCell>
              <TableCell
                sx={{ position: "sticky", right: 0, background: "#f0f0f0" }}
              >
                <b>Action</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {displayedEmployees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={11} align="center">
                  No data found
                </TableCell>
              </TableRow>
            ) : (
              displayedEmployees.map((emp, idx) => (
                <TableRow key={emp.employee_id}>
                  <TableCell>
                    <Avatar
                      src={`${API_BASE_URL}${emp.photo}`}
                      sx={{ mx: "auto" }}
                    />
                  </TableCell>

                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.worker_category}</TableCell>
                  <TableCell>{emp.total_days}</TableCell>
                  <TableCell>{emp.present_days}</TableCell>
                  <TableCell>{emp.half_days}</TableCell>
                  <TableCell>{emp.absent_days}</TableCell>
                  <TableCell>{emp.total_overtime}</TableCell>
                  <TableCell>₹{emp.total_advance}</TableCell>
                  <TableCell>₹{emp.total_earning}</TableCell>

                  {/* ACTION */}
                  <TableCell
                    sx={{ position: "sticky", right: 0, background: "#f0f0f0" }}
                  >
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        color="info"
                        onClick={() => handleViewOpen(emp)}
                      >
                        <Visibility fontSize="small" />
                      </IconButton>

                      <IconButton
                        color="secondary"
                        onClick={() => handleHistoryOpen(emp)}
                      >
                        <Article fontSize="small" />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* VIEW MODAL */}
      {/* View Modal */}
      <Dialog open={viewOpen} onClose={handleViewClose} maxWidth="sm" fullWidth>
        <DialogTitle>👷 Employee Details</DialogTitle>
        <DialogContent>
          {selectedEmployee && (
            <Box sx={{ mt: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} textAlign="center">
                  <Avatar
                    alt={selectedEmployee.name}
                    src={`${API_BASE_URL}${selectedEmployee.photo}`}
                    sx={{ width: 80, height: 80, mx: "auto", mb: 1 }}
                  />
                  <Typography variant="h6">{selectedEmployee.name}</Typography>
                  <Typography color="text.secondary">
                    {selectedEmployee.worker_category}
                  </Typography>
                </Grid>

                <Grid item xs={6}>
                  <Typography>
                    <b>Total Days:</b> {selectedEmployee.total_days}
                  </Typography>
                </Grid>

                <Grid item xs={4}>
                  <Typography color="green">
                    <b>Present:</b> {selectedEmployee.present_days}
                  </Typography>
                </Grid>

                <Grid item xs={4}>
                  <Typography color="orange">
                    <b>Half Day:</b> {selectedEmployee.half_days}
                  </Typography>
                </Grid>

                <Grid item xs={4}>
                  <Typography color="red">
                    <b>Absent:</b> {selectedEmployee.absent_days}
                  </Typography>
                </Grid>

                <Grid item xs={6}>
                  <Typography>
                    <b>Overtime:</b> ₹{selectedEmployee.total_overtime}
                  </Typography>
                </Grid>

                <Grid item xs={6}>
                  <Typography>
                    <b>Advance:</b> ₹{selectedEmployee.total_advance}
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="h6">
                    <b>Total Earning:</b> ₹{selectedEmployee.total_earning}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleViewClose}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* HISTORY MODAL */}
      <Dialog
        open={historyOpen}
        onClose={handleHistoryClose}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>📅 Attendance History</DialogTitle>

        <DialogContent sx={{ maxHeight: "70vh", overflowY: "auto" }}>
          {selectedEmployee && (
            <Box id="historyPrintSection">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <b>Date</b>
                    </TableCell>
                    <TableCell>
                      <b>Attendance</b>
                    </TableCell>
                    <TableCell>
                      <b>Overtime (₹)</b>
                    </TableCell>
                    <TableCell>
                      <b>Advance (₹)</b>
                    </TableCell>
                    <TableCell>
                      <b>Earning (₹)</b>
                    </TableCell>
                    <TableCell>
                      <b>Remarks</b>
                    </TableCell>
                    <TableCell className="action-col">
                      <b>Action</b>
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {employeeHistory.map((h, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{h.date}</TableCell>
                      <TableCell>{h.attendance_type}</TableCell>
                      <TableCell>{h.overtime}</TableCell>
                      <TableCell>₹{h.advance}</TableCell>
                      <TableCell>₹{h.earning}</TableCell>
                      <TableCell>{h.remark}</TableCell>

                      <TableCell className="action-col">
                        <Stack direction="row" spacing={1}>
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() => handleEdit(h, idx)}
                          >
                            Edit
                          </Button>

                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            onClick={() => handleDelete(h, idx)}
                          >
                            Delete
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handlePrint} variant="contained">
            Print
          </Button>
          <Button onClick={handleHistoryClose}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* EDIT MODAL */}
      <Dialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit Attendance</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {/* Attendance Type */}
            <FormControl size="small" fullWidth>
              <InputLabel>Attendance Type</InputLabel>
              <Select
                value={editAttendance}
                onChange={(e) => setEditAttendance(e.target.value)}
                label="Attendance Type"
              >
                <MenuItem value="Present">Present</MenuItem>
                <MenuItem value="Half Day">Half Day</MenuItem>
                <MenuItem value="Absent">Absent</MenuItem>
              </Select>
            </FormControl>

            {/* Overtime */}
            <TextField
              label="Overtime (₹)"
              type="number"
              size="small"
              fullWidth
              value={editOvertime}
              onChange={(e) => setEditOvertime(e.target.value)}
            />

            {/* Advance */}
            <TextField
              label="Advance (₹)"
              type="number"
              size="small"
              fullWidth
              value={editAdvance}
              onChange={(e) => setEditAdvance(e.target.value)}
            />

            {/* Earning */}
            <TextField
              label="Earning (₹)"
              type="number"
              size="small"
              fullWidth
              value={editEarning}
              onChange={(e) => setEditEarning(e.target.value)}
            />

            {/* NEW: Remark */}
            <TextField
              label="Remark"
              size="small"
              fullWidth
              value={editRemark}
              onChange={(e) => setEditRemark(e.target.value)}
              placeholder="Add or update remark..."
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AttendanceRecord;
