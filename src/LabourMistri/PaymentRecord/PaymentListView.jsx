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

const EmployeePaymentRecord = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [employeeDetails, setEmployeeDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewOpen, setViewOpen] = useState(false);

  const token = localStorage.getItem("hominexAccessToken");

  // ✅ Fetch Employee ID
  useEffect(() => {
    const fetchEmployeeId = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/labour-mistri/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data && res.data.employee_id) {
          setEmployeeId(res.data.employee_id);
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

  // ✅ Fetch Attendance + Payment Data
  useEffect(() => {
    if (!employeeId) return;

    const fetchData = async () => {
      try {
        const [attendanceRes, paymentRes] = await Promise.all([
          axios.get(
            `${API_BASE_URL}/contractor/attendance-by-employee/?employee_id=${employeeId}`,
            { headers: { Authorization: `Bearer ${token}` } }
          ),
          axios.get(
            `${API_BASE_URL}/contractor/payment-by-employee/?employee_id=${employeeId}`,
            { headers: { Authorization: `Bearer ${token}` } }
          ),
        ]);

        const attendanceData = attendanceRes.data;
        const paymentData = paymentRes.data;

        // ✅ Total earnings from attendance
        const totalEarnings = Array.isArray(attendanceData)
          ? attendanceData.reduce((acc, a) => acc + (a.earning || 0), 0)
          : 0;

        // ✅ Total advance from attendance
        const totalAdvance = Array.isArray(attendanceData)
          ? attendanceData.reduce((acc, a) => acc + (a.advance || 0), 0)
          : 0;

        // ✅ Total paid from payments
        const totalPaid = Array.isArray(paymentData)
          ? paymentData.reduce((acc, p) => acc + (p.pay_amount || 0), 0)
          : 0;

        // ✅ Remaining = Earnings - (Paid + Advance)
        const remaining = totalEarnings - (totalPaid + totalAdvance);

        if (Array.isArray(paymentData) && paymentData.length > 0) {
          const emp = {
            name:
              paymentData[0].employee_details?.name ||
              attendanceData[0]?.employee_details?.name ||
              "N/A",
            worker_category:
              paymentData[0].employee_details?.worker_category ||
              attendanceData[0]?.employee_details?.category ||
              "N/A",
            photo:
              paymentData[0].employee_details?.photo ||
              attendanceData[0]?.employee_details?.photo ||
              "/media/default-avatar.png",
            total_paid: totalPaid,
            total_advance: totalAdvance,
            total_earnings: totalEarnings,
            remaining: remaining < 0 ? 0 : remaining,
            payment_count: paymentData.length,
            latest_payment:
              paymentData.sort(
                (a, b) => new Date(b.payment_date) - new Date(a.payment_date)
              )[0]?.payment_date || "N/A",
            history: paymentData,
          };
          setEmployeeDetails(emp);
          setPaymentHistory(emp.history);
        } else {
          setEmployeeDetails(null);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [employeeId, token]);

  const handleViewOpen = () => setViewOpen(true);
  const handleViewClose = () => setViewOpen(false);

  const handlePrint = () => {
    if (!employeeDetails) return;
    const printContent = document.getElementById(
      "paymentPrintSection"
    ).innerHTML;
    const newWin = window.open("", "_blank", "width=900,height=700");
    newWin.document.write(`
      <html>
        <head>
          <title>Payment History - ${employeeDetails.name}</title>
          <style>
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #000; padding: 8px; text-align: center; }
            th { background-color: #f2f2f2; }
            body { font-family: Arial, sans-serif; margin: 20px; }
            h2 { text-align: center; }
          </style>
        </head>
        <body>
          <h2>Payment History - ${employeeDetails.name}</h2>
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

  if (!employeeDetails)
    return (
      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Typography variant="h6" align="center">
          No payment records found for your Employee ID.
        </Typography>
      </Container>
    );

  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h5" gutterBottom>
        My Payment Summary
      </Typography>

      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} textAlign="center">
            <Avatar
              alt={employeeDetails.name}
              src={`${API_BASE_URL}${employeeDetails.photo}`}
              sx={{ width: 80, height: 80, mx: "auto", mb: 1 }}
            />
            <Typography variant="h6">{employeeDetails.name}</Typography>
            <Typography color="text.secondary">
              {employeeDetails.worker_category}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <b>Total Earnings:</b> ₹{employeeDetails.total_earnings}
          </Grid>
          <Grid item xs={6}>
            <b>Total Paid:</b> ₹{employeeDetails.total_paid}
          </Grid>
          <Grid item xs={6}>
            <b>Total Advance:</b> ₹{employeeDetails.total_advance}
          </Grid>
          <Grid item xs={12}>
            <b>Remaining Amount:</b> ₹{employeeDetails.remaining}
          </Grid>
          <Grid item xs={12}>
            <b>Last Payment Date:</b> {employeeDetails.latest_payment}
          </Grid>
        </Grid>

        <Box textAlign="center" mt={2}>
          <Button variant="contained" onClick={handleViewOpen}>
            View Payment History
          </Button>
        </Box>
      </Paper>

      <Dialog open={viewOpen} onClose={handleViewClose} maxWidth="md" fullWidth>
        <DialogTitle>💰 My Payment History</DialogTitle>
        <DialogContent sx={{ maxHeight: "70vh", overflowY: "auto" }}>
          <Box id="paymentPrintSection">
            <Table size="small" sx={{ width: "100%" }}>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Amount (₹)</TableCell>
                  <TableCell>Mode</TableCell>
                  <TableCell>Remarks</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paymentHistory.map((p, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{p.payment_date}</TableCell>
                    <TableCell>₹{p.pay_amount}</TableCell>
                    <TableCell>{p.pay_mode}</TableCell>
                    <TableCell>{p.remark}</TableCell>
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

export default EmployeePaymentRecord;
