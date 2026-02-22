// src/pages/contractor/PaymentRecords.jsx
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
  Avatar,
  Box,
  Stack,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Grid,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import { Visibility, Article } from "@mui/icons-material";
import axios from "axios";

// ⭐ SERVICE IMPORTS
import {
  getPayments,
  partialUpdatePayment,
  deletePayment,
} from "../../Service/Service";

// const API_BASE_URL = "http://127.0.0.1:8000";
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const PaymentRecords = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [payments, setPayments] = useState([]);
  const [summary, setSummary] = useState([]);
  const [filteredSummary, setFilteredSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);

  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Edit states
  const [editOpen, setEditOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [editMode, setEditMode] = useState("");
  const [editRemarks, setEditRemarks] = useState("");

  const token = localStorage.getItem("hominexAccessToken");

  // ----------------------------------------------------------------
  // LOAD ALL DATA USING SERVICES
  // ----------------------------------------------------------------
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [empRes, attRes, payRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/contractor/workers/`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_BASE_URL}/contractor/attendance/`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          getPayments(token),
        ]);

        setEmployees(empRes.data);
        setAttendance(attRes.data);
        setPayments(payRes);

        const empMap = {};
        empRes.data.forEach((emp) => {
          empMap[emp.id] = {
            ...emp,
            total_earning: 0,
            total_paid: 0,
            attendance_count: 0,
            payment_count: 0,
            advance_total: 0,
            history: [],
          };
        });

        attRes.data.forEach((a) => {
          if (empMap[a.employee]) {
            empMap[a.employee].total_earning += a.earning || 0;
            empMap[a.employee].attendance_count += 1;
            empMap[a.employee].advance_total += a.advance || 0;
          }
        });

        payRes.forEach((p) => {
          if (empMap[p.employee]) {
            empMap[p.employee].total_paid += p.pay_amount || 0;
            empMap[p.employee].payment_count += 1;
            empMap[p.employee].history.push({
              id: p.id,
              date: p.payment_date,
              amount: p.pay_amount,
              mode: p.pay_mode,
              remarks: p.remark,
            });
          }
        });

        const combined = Object.values(empMap);
        setSummary(combined);
        setFilteredSummary(combined);
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [token]);

  // ----------------------------------------------------------------
  // SEARCH + FILTER
  // ----------------------------------------------------------------
  useEffect(() => {
    const filtered = summary.filter((emp) => {
      const matchName = emp.name.toLowerCase().includes(searchText.toLowerCase());
      const matchCategory = categoryFilter
        ? emp.worker_category === categoryFilter
        : true;
      return matchName && matchCategory;
    });
    setFilteredSummary(filtered);
  }, [searchText, categoryFilter, summary]);

  // ----------------------------------------------------------------
  // VIEW & HISTORY
  // ----------------------------------------------------------------
  const handleViewOpen = (emp) => {
    setSelectedEmployee(emp);
    setViewOpen(true);
  };

  const handleHistoryOpen = (emp) => {
    setSelectedEmployee(emp);
    setHistoryOpen(true);
  };

  const handleViewClose = () => setViewOpen(false);
  const handleHistoryClose = () => setHistoryOpen(false);

  // ----------------------------------------------------------------
  // PRINT
  // ----------------------------------------------------------------
  const handlePrint = () => {
    if (!selectedEmployee) return;

    const printContent = document.getElementById("paymentPrintSection").innerHTML;
    const newWin = window.open("", "_blank", "width=900,height=700");

    newWin.document.write(`
      <html>
        <head>
          <title>Payment History - ${selectedEmployee.name}</title>
          <style>
            body { font-family: Arial; margin: 20px; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #000; padding: 8px; text-align: center; }
            th { background: #f2f2f2; }
            img, .MuiAvatar-root { display: none !important; }
            .action-col, .action-col * { display: none !important; }
          </style>
        </head>
        <body>
          <h2 style="text-align:center">Payment History - ${selectedEmployee.name}</h2>
          ${printContent}
        </body>
      </html>
    `);

    newWin.document.close();
    newWin.print();
  };

  // ----------------------------------------------------------------
  // EDIT PAYMENT
  // ----------------------------------------------------------------
  const handleEditPayment = (payment, index) => {
    setEditingPayment(payment);
    setEditingIndex(index);
    setEditAmount(payment.amount);
    setEditMode(payment.mode);
    setEditRemarks(payment.remarks);
    setEditOpen(true);
  };

  const handleEditSave = async () => {
    if (!editingPayment) return;

    // Update UI instantly
    const updatedHistory = [...selectedEmployee.history];
    updatedHistory[editingIndex] = {
      ...editingPayment,
      amount: parseFloat(editAmount),
      mode: editMode,
      remarks: editRemarks,
    };

    setSelectedEmployee({
      ...selectedEmployee,
      history: updatedHistory,
    });

    setEditOpen(false);

    // Call SERVICE
    partialUpdatePayment(
      editingPayment.id,
      {
        pay_amount: parseFloat(editAmount),
        pay_mode: editMode,
        remark: editRemarks,
      },
      token
    ).catch((err) => console.error(err));
  };

  // ----------------------------------------------------------------
  // DELETE PAYMENT
  // ----------------------------------------------------------------
  const handleDeletePayment = async (payment, index) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) return;

    const updatedHistory = [...selectedEmployee.history];
    updatedHistory.splice(index, 1);

    setSelectedEmployee({
      ...selectedEmployee,
      history: updatedHistory,
    });

    deletePayment(payment.id, token).catch((err) => console.error(err));
  };

  // ----------------------------------------------------------------
  // LOADING STATE
  // ----------------------------------------------------------------
  if (loading)
    return (
      <Box
        sx={{
          height: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );

  // ----------------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------------
  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h5" gutterBottom>
        Payment Records
      </Typography>

      {/* Search + Filter */}
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <TextField
          label="Search Employee"
          size="small"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Mistri">Mistri</MenuItem>
            <MenuItem value="Labour">Labour</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Employee Table */}
      <TableContainer component={Paper} sx={{ maxHeight: "75vh" }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell><b>Profile</b></TableCell>
              <TableCell><b>Employee</b></TableCell>
              <TableCell><b>Category</b></TableCell>
              <TableCell><b>Total Attendance</b></TableCell>
              <TableCell><b>Total Earning (₹)</b></TableCell>
              <TableCell><b>Total Paid (₹)</b></TableCell>
              <TableCell><b>Advance (₹)</b></TableCell>
              <TableCell><b>Pending (₹)</b></TableCell>
              <TableCell><b>No. of Payments</b></TableCell>
              <TableCell sx={{ position: "sticky", right: 0, background: "#f0f0f0" }}>
                <b>Action</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredSummary.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>
                  <Avatar src={`${API_BASE_URL}${emp.photo}`} sx={{ mx: "auto" }} />
                </TableCell>
                <TableCell>{emp.name}</TableCell>
                <TableCell>{emp.worker_category}</TableCell>
                <TableCell>{emp.attendance_count}</TableCell>
                <TableCell>₹{emp.total_earning}</TableCell>
                <TableCell>₹{emp.total_paid}</TableCell>
                <TableCell>₹{emp.advance_total}</TableCell>
                <TableCell>
                  ₹{Math.max(emp.total_earning - emp.total_paid - emp.advance_total, 0)}
                </TableCell>
                <TableCell>{emp.payment_count}-Times</TableCell>

                <TableCell
                  sx={{ position: "sticky", right: 0, background: "#f0f0f0" }}
                >
                  <Stack direction="row" spacing={1}>
                    <IconButton color="info" onClick={() => handleViewOpen(emp)}>
                      <Visibility fontSize="small" />
                    </IconButton>

                    <IconButton color="secondary" onClick={() => handleHistoryOpen(emp)}>
                      <Article fontSize="small" />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* VIEW MODAL */}
      <Dialog open={viewOpen} onClose={handleViewClose} maxWidth="sm" fullWidth>
        <DialogTitle>👷 Employee Overview</DialogTitle>
        <DialogContent>
          {selectedEmployee && (
            <Box sx={{ textAlign: "center", mt: 2 }}>
              <Avatar
                src={`${API_BASE_URL}${selectedEmployee.photo}`}
                sx={{ width: 80, height: 80, mx: "auto", mb: 2 }}
              />

              <Typography variant="h6">{selectedEmployee.name}</Typography>
              <Typography color="text.secondary">{selectedEmployee.worker_category}</Typography>

              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={6}><Typography><b>Total Earning:</b> ₹{selectedEmployee.total_earning}</Typography></Grid>
                <Grid item xs={6}><Typography><b>Total Paid:</b> ₹{selectedEmployee.total_paid}</Typography></Grid>
                <Grid item xs={6}><Typography><b>Advance:</b> ₹{selectedEmployee.advance_total}</Typography></Grid>
                <Grid item xs={6}>
                  <Typography color="red">
                    <b>Pending:</b> ₹
                    {Math.max(
                      selectedEmployee.total_earning -
                      selectedEmployee.total_paid -
                      selectedEmployee.advance_total,
                      0
                    )}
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

      {/* PAYMENT HISTORY MODAL */}
      <Dialog open={historyOpen} onClose={handleHistoryClose} maxWidth="md" fullWidth>
        <DialogTitle>💰 Payment History</DialogTitle>

        <DialogContent sx={{ maxHeight: "70vh", overflowY: "auto" }}>
          {selectedEmployee && (
            <Box id="paymentPrintSection" sx={{ mt: 1 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell><b>Date</b></TableCell>
                    <TableCell><b>Amount (₹)</b></TableCell>
                    <TableCell><b>Mode</b></TableCell>
                    <TableCell><b>Remarks</b></TableCell>
                    <TableCell className="action-col"><b>Action</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {selectedEmployee.history.map((p, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{p.date}</TableCell>
                      <TableCell>₹{p.amount}</TableCell>
                      <TableCell>{p.mode}</TableCell>
                      <TableCell>{p.remarks}</TableCell>

                      <TableCell className="action-col">
                        <Stack direction="row" spacing={1}>
                          <Button size="small" variant="outlined" onClick={() => handleEditPayment(p, idx)}>Edit</Button>
                          <Button size="small" variant="outlined" color="error" onClick={() => handleDeletePayment(p, idx)}>Delete</Button>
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
          <Button variant="contained" onClick={handlePrint}>Print</Button>
          <Button onClick={handleHistoryClose}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* EDIT PAYMENT MODAL */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Payment</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="Amount"
              type="number"
              size="small"
              value={editAmount}
              onChange={(e) => setEditAmount(e.target.value)}
            />

            <TextField
              label="Mode"
              size="small"
              value={editMode}
              onChange={(e) => setEditMode(e.target.value)}
            />

            <TextField
              label="Remarks"
              size="small"
              value={editRemarks}
              onChange={(e) => setEditRemarks(e.target.value)}
            />
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default PaymentRecords;
