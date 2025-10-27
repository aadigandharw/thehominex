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
import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

const AttendanceRecord = () => {
  const [employeeHistory, setEmployeeHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewOpen, setViewOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const token = localStorage.getItem("hominexAccessToken");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `${API_BASE_URL}/contractor/employee-attendance/`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = res.data;

        // assuming backend sends only the logged-in employee's records
        if (data.length > 0) {
          const emp = {
            name: data[0].employee_details?.name || "N/A",
            worker_category: data[0].employee_details?.category || "N/A",
            photo: data[0].employee_details?.photo || "/media/default-avatar.png",
            total_days: data.length,
            present_days: data.filter((r) => r.attendance_type === "Present").length,
            half_days: data.filter((r) => r.attendance_type === "Half Day").length,
            absent_days: data.filter((r) => r.attendance_type === "Absent").length,
            total_overtime: data.reduce((acc, r) => acc + (r.overtime || 0), 0),
            total_advance: data.reduce((acc, r) => acc + (r.advance || 0), 0),
            total_earning: data.reduce((acc, r) => acc + (r.earning || 0), 0),
            history: data,
          };
          setSelectedEmployee(emp);
          setEmployeeHistory(emp.history);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  const handleViewOpen = () => setViewOpen(true);
  const handleViewClose = () => setViewOpen(false);

  const handlePrint = () => {
    if (!selectedEmployee) return;
    const printContent = document.getElementById("historyPrintSection").innerHTML;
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
    newWin.focus();
    newWin.print();
    newWin.close();
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
        <CircularProgress />
      </Box>
    );

  if (!selectedEmployee)
    return (
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Typography variant="h6" align="center">
          No attendance records found.
        </Typography>
      </Container>
    );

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
              src={`${API_BASE_URL}${selectedEmployee.photo}`}
              sx={{ width: 80, height: 80, mx: "auto", mb: 1 }}
            />
            <Typography variant="h6">{selectedEmployee.name}</Typography>
            <Typography color="text.secondary">{selectedEmployee.worker_category}</Typography>
          </Grid>
          <Grid item xs={6}><b>Total Days:</b> {selectedEmployee.total_days}</Grid>
          <Grid item xs={2} color="green"><b>Present:</b> {selectedEmployee.present_days}</Grid>
          <Grid item xs={2} color="orange"><b>Half Day:</b> {selectedEmployee.half_days}</Grid>
          <Grid item xs={2} color="red"><b>Absent:</b> {selectedEmployee.absent_days}</Grid>
          <Grid item xs={6}><b>Overtime:</b> ₹{selectedEmployee.total_overtime}</Grid>
          <Grid item xs={6}><b>Advance:</b> ₹{selectedEmployee.total_advance}</Grid>
          <Grid item xs={12}><b>Total Earning:</b> ₹{selectedEmployee.total_earning}</Grid>
        </Grid>
        <Box textAlign="center" mt={2}>
          <Button variant="contained" onClick={handleViewOpen}>View History</Button>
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
          <Button variant="contained" onClick={handlePrint}>Print</Button>
          <Button onClick={handleViewClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AttendanceRecord;
