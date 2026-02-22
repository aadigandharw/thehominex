import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  FormControl,
  InputLabel,
  Select,
  Stack,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  Avatar,
} from "@mui/material";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../../Service/Api";
import { getWorkers, createPayment, getPayments } from "../../Service/Service";

// const API_BASE_URL = "http://127.0.0.1:8000";
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const EmployeePayment = () => {
  const [workers, setWorkers] = useState([]);
  const [attendances, setAttendances] = useState([]);
  const [payments, setPayments] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [payRow, setPayRow] = useState(null);
  const [remark, setRemark] = useState("");
  const [payAmount, setPayAmount] = useState("");
  const [paymentTo, setPaymentTo] = useState("");
  const [payMode, setPayMode] = useState("");
  const [upiCheckNo, setUpiCheckNo] = useState("");
  const [remaining, setRemaining] = useState(0);

  const token = localStorage.getItem("hominexAccessToken");

  // Fetch workers
  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const data = await getWorkers(token);
        setWorkers(data);
      } catch (err) {
        console.error("Error fetching workers:", err);
      }
    };
    fetchWorkers();
  }, [token]);

  // Fetch attendance
  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await API.get(`${API_BASE_URL}/contractor/attendance/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAttendances(res.data);
      } catch (err) {
        console.error("Error fetching attendance:", err);
      }
    };
    fetchAttendance();
  }, [token]);

  // Fetch payments
  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await getPayments(token);
        setPayments(res);
      } catch (err) {
        console.error("Error fetching payments:", err);
      }
    };
    fetchPayments();
  }, [token]);

  // Filter workers
  const filteredWorkers = workers.filter((emp) => {
    const empName = emp.name || emp.employee_details?.name;
    const empCategory = emp.worker_category || emp.employee_details?.category;
    const byName = searchName
      ? empName.toLowerCase().includes(searchName.toLowerCase())
      : true;
    const byCategory = selectedCategory
      ? empCategory === selectedCategory
      : true;
    return byName && byCategory;
  });

  // Totals
  const getTotals = (emp) => {
    if (!emp)
      return { totalEarned: 0, totalAdvance: 0, totalPaid: 0, remainingAmt: 0 };
    const empId = emp.id || emp.employee_details?.id;

    const empAttendance = attendances.filter((a) => a.employee === empId);
    const totalEarned = empAttendance.reduce(
      (sum, rec) => sum + (rec.earning || 0),
      0
    );
    const totalAdvance = empAttendance.reduce(
      (sum, rec) => sum + (rec.advance || 0),
      0
    );

    const empPayments = payments.filter((p) => p.employee === empId);
    const totalPaid = empPayments.reduce(
      (sum, rec) => sum + (rec.pay_amount || 0),
      0
    );

    const remainingAmt = totalEarned - (totalAdvance + totalPaid);
    return { totalEarned, totalAdvance, totalPaid, remainingAmt };
  };

  // Payment dialog
  const handlePayClick = (emp) => {
    setPayRow(emp);
    const { remainingAmt } = getTotals(emp);
    setRemaining(remainingAmt);
    setPayAmount("");
    setPaymentTo("");
    setPayMode("");
    setUpiCheckNo("");
    setRemark("");
    setOpenAdd(true);
  };
  const handleCloseAdd = () => setOpenAdd(false);

  // Live remaining update
  const handlePayAmountChange = (e) => {
    const amount = parseFloat(e.target.value) || 0;
    setPayAmount(amount);
    if (payRow) {
      const { totalEarned, totalAdvance, totalPaid } = getTotals(payRow);
      setRemaining(totalEarned - (totalAdvance + totalPaid + amount));
    }
  };

  // Submit payment
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!payRow) return;
    try {
      await createPayment(
        {
          employee: payRow.id,
          pay_amount: parseFloat(payAmount),
          payment_to: paymentTo,
          pay_mode: payMode,
          upi_check_no: upiCheckNo,
          remark: remark,
        },
        token
      );

      toast.success("Payment Successful!");
      const res = await getPayments(token);
      setPayments(res);

      // Reset dialog
      const { remainingAmt } = getTotals(payRow);
      setRemaining(remainingAmt);
      setOpenAdd(false);
    } catch (err) {
      console.error("Payment failed:", err);
      toast.error("Payment Failed!");
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 3, mb: 6 }}>
      <Typography variant="h5" gutterBottom textAlign="center">
        💰 Employee Payments
      </Typography>

      {/* Filters */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Search Employee"
          variant="outlined"
          size="small"
          fullWidth
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Category</InputLabel>
          <Select
            value={selectedCategory}
            label="Category"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Labour">Labour</MenuItem>
            <MenuItem value="Mistri">Mistri</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {/* Employee Table */}
      <Paper sx={{ overflowX: "auto" }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell>
                <b>Profile</b>
              </TableCell>
              <TableCell>
                <b>Employee</b>
              </TableCell>
              <TableCell>
                <b>Category</b>
              </TableCell>
              <TableCell>
                <b>Total Earned</b>
              </TableCell>
              <TableCell>
                <b>Total Advance</b>
              </TableCell>
              <TableCell>
                <b>Total Paid</b>
              </TableCell>
              <TableCell>
                <b>Remaining</b>
              </TableCell>
              <TableCell
                sx={{
                  position: "sticky",
                  right: 0,
                  background: "#f8f9fa",
                  zIndex: 2,
                }}
              >
                <b>Action</b>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredWorkers.map((emp) => {
              const { totalEarned, totalAdvance, totalPaid, remainingAmt } =
                getTotals(emp);
              const empName = emp.name || emp.employee_details?.name;
              const empCategory =
                emp.worker_category || emp.employee_details?.category;
              const empPhoto = emp.photo || emp.employee_details?.photo;

              return (
                <TableRow key={emp.id}>
                  <TableCell>
                    <Avatar
                      alt={emp.name}
                      src={`${API_BASE_URL}${emp.photo}`}
                      sx={{ width: 45, height: 45, mx: "auto" }}
                    />
                  </TableCell>
                  <TableCell>{empName}</TableCell>
                  <TableCell>{empCategory}</TableCell>
                  <TableCell>₹{totalEarned}</TableCell>
                  <TableCell>₹{totalAdvance}</TableCell>
                  <TableCell>₹{totalPaid}</TableCell>
                  <TableCell>
                    <b style={{ color: remainingAmt <= 0 ? "green" : "red" }}>
                      ₹{remainingAmt}
                    </b>
                  </TableCell>
                  <TableCell
                    sx={{
                      position: "sticky",
                      right: 0,
                      background: "#f8f9fa",
                      textAlign: "center",
                    }}
                  >
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handlePayClick(emp)}
                    >
                      Pay
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Paper>

      {/* Payment Dialog */}
      <Dialog open={openAdd} maxWidth="xs" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle
            sx={{
              background: "linear-gradient(90deg, #0a0f2c, #1e2a78)",
              color: "#fff",
              fontWeight: "bold",
              textAlign: "center",
              py: 1.5,
            }}
          >
            💳 Pay {payRow?.name}
          </DialogTitle>
          <DialogContent dividers sx={{ px: 2, pb: 2 }}>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <Typography variant="body2">
                  Total Earned: <b>₹{getTotals(payRow).totalEarned}</b>
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2">
                  Total Advance: <b>₹{getTotals(payRow).totalAdvance}</b>
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2">
                  Total Paid: <b>₹{getTotals(payRow).totalPaid}</b>
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Pay Amount"
                  type="number"
                  fullWidth
                  size="small"
                  value={payAmount}
                  onChange={handlePayAmountChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Payment To"
                  fullWidth
                  size="small"
                  value={paymentTo}
                  onChange={(e) => setPaymentTo(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Payment Mode"
                  fullWidth
                  size="small"
                  value={payMode}
                  onChange={(e) => setPayMode(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="UPI/Cheque No"
                  fullWidth
                  size="small"
                  value={upiCheckNo}
                  onChange={(e) => setUpiCheckNo(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Remark"
                  fullWidth
                  multiline
                  rows={2}
                  size="small"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2">
                  Remaining Amount: <b>₹{remaining}</b>
                </Typography>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ justifyContent: "space-between", px: 2, py: 1 }}>
            <Button onClick={handleCloseAdd} color="error" size="small">
              ❌ Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{ background: "#0a0f2c" }}
              size="small"
            >
              ✅ Confirm Payment
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default EmployeePayment;
