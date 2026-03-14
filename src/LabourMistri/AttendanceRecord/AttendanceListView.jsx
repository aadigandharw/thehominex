import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar,
  Box,
  CircularProgress,
  Grid,
} from "@mui/material";

import {
  getEmployeeSelfId,
  getAttendanceByEmployee,
} from "../../Service/Service";

// const API_BASE_URL = "http://127.0.0.1:8000";
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const AttendanceRecord = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [employeeHistory, setEmployeeHistory] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewOpen, setViewOpen] = useState(false);

  const token = localStorage.getItem("hominexAccessToken");

  // 1️⃣ Fetch Employee ID (Labour/Mistri)
  useEffect(() => {
    const fetchEmployeeId = async () => {
      try {
        const res = await getEmployeeSelfId(token);

        if (res && res.employee_id) {
          setEmployeeId(res.employee_id);
        } else {
          setLoading(false);
        }
      } catch (err) {
        console.error("Error fetching employee ID:", err);
        setLoading(false);
      }
    };

    fetchEmployeeId();
  }, [token]);

  // 2️⃣ Fetch Attendance History
  useEffect(() => {
    if (!employeeId) return;

    const fetchAttendance = async () => {
      try {
        const data = await getAttendanceByEmployee(employeeId, token);

        if (Array.isArray(data) && data.length > 0) {
          const emp = {
            name: data[0].employee_details?.name || "N/A",
            category: data[0].employee_details?.category || "N/A",
            photo:
              data[0].employee_details?.photo || "/media/default-avatar.png",

            total_days: data.length,
            present_days: data.filter((r) => r.attendance_type === "Present")
              .length,
            half_days: data.filter((r) => r.attendance_type === "Half Day")
              .length,
            absent_days: data.filter((r) => r.attendance_type === "Absent")
              .length,

            total_overtime: data.reduce((a, b) => a + (b.overtime || 0), 0),
            total_advance: data.reduce((a, b) => a + (b.advance || 0), 0),
            total_earning: data.reduce((a, b) => a + (b.earning || 0), 0),

            history: data,
          };

          setSelectedEmployee(emp);
          setEmployeeHistory(emp.history);
        } else {
          setSelectedEmployee(null);
        }
      } catch (err) {
        console.error("Attendance fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [employeeId, token]);

  const handleViewOpen = () => setViewOpen(true);
  const handleViewClose = () => setViewOpen(false);

  // 3️⃣ Print History
  const handlePrint = () => {
    if (!selectedEmployee) return;

    const printContent =
      document.getElementById("historyPrintSection").innerHTML;

    const newWin = window.open("", "_blank", "width=900,height=700");

    newWin.document.write(`
      <html>
        <head>
          <title>Attendance History - ${selectedEmployee.name}</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #000; padding: 8px; text-align: center; }
            th { background-color: #f2f2f2; }
            body { font-family: Arial, sans-serif; margin: 20px; }
            h2 { text-align: center; }
          </style>
        </head>
        <body>
          <h2>Attendance History - ${selectedEmployee.name}</h2>
          ${printContent}
        </body>
      </html>
    `);

    newWin.document.close();
    newWin.print();
    newWin.close();
  };

  // LOADING
  if (loading)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <CircularProgress />
      </Box>
    );

  // NO RECORD
  if (!selectedEmployee)
    return (
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Typography variant="h6" align="center">
          No attendance records found for your Employee ID.
        </Typography>
      </Container>
    );

  // 4️⃣ FULL UI
  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h5" gutterBottom>
        My Attendance Summary
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} textAlign="center">
            <Avatar
              alt={selectedEmployee.name}
              // src={`${API_BASE_URL}${selectedEmployee.photo}`}
              src={selectedEmployee.photo || undefined}
              sx={{ width: 80, height: 80, mx: "auto", mb: 1 }}
            />
            <Typography variant="h6">{selectedEmployee.name}</Typography>
            <Typography color="text.secondary">
              {selectedEmployee.category}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <b>Total Days:</b> {selectedEmployee.total_days}
          </Grid>
          <Grid item xs={2}>
            <b>Present:</b> {selectedEmployee.present_days}
          </Grid>
          <Grid item xs={2}>
            <b>Half Day:</b> {selectedEmployee.half_days}
          </Grid>
          <Grid item xs={2}>
            <b>Absent:</b> {selectedEmployee.absent_days}
          </Grid>

          <Grid item xs={6}>
            <b>Overtime:</b> ₹{selectedEmployee.total_overtime}
          </Grid>
          <Grid item xs={6}>
            <b>Advance:</b> ₹{selectedEmployee.total_advance}
          </Grid>

          <Grid item xs={12}>
            <b>Total Earning:</b> ₹{selectedEmployee.total_earning}
          </Grid>
        </Grid>

        <Box textAlign="center" mt={2}>
          <Button variant="contained" onClick={handleViewOpen}>
            View History
          </Button>
        </Box>
      </Paper>

      {/* History Modal */}
      <Dialog open={viewOpen} onClose={handleViewClose} maxWidth="md" fullWidth>
        <DialogTitle>👷 My Attendance History</DialogTitle>

        <DialogContent sx={{ maxHeight: "70vh", overflowY: "auto" }}>
          <Box id="historyPrintSection">
            <Table size="small" sx={{ width: "100%" }}>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Attendance</TableCell>
                  <TableCell>Overtime (₹)</TableCell>
                  <TableCell>Advance (₹)</TableCell>
                  <TableCell>Earning (₹)</TableCell>
                  <TableCell>Remarks</TableCell>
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button variant="contained" onClick={handlePrint}>
            Print
          </Button>
          <Button onClick={handleViewClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AttendanceRecord;
