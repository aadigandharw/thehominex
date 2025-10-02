import React, { useState } from "react";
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
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

// Dummy data
const projects = [
  { id: 1, name: "Highway Construction" },
  { id: 2, name: "Bridge Project" },
];

const employees = [
  { id: 1, name: "Ramesh", projectId: 1, totalEarned: 20000, remaining: 5000 },
  { id: 2, name: "Suresh", projectId: 2, totalEarned: 15000, remaining: 2000 },
];

const EmployeePayment = () => {
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState("");

  const [openAdd, setOpenAdd] = useState(false);
  const [payRow, setPayRow] = useState(null);

  const [rows, setRows] = useState([
    { pay_amount: "", payment_to: "", pay_mode: "", upi_check_no: "" },
  ]);
  const [remark, setRemark] = useState("");

  const [totalPaid, setTotalPaid] = useState(0);
  const [remaining, setRemaining] = useState(0);

  const filteredEmployees = employees.filter(
    (emp) =>
      (selectedProject ? emp.projectId === parseInt(selectedProject) : true) &&
      (selectedEmployee ? emp.id === parseInt(selectedEmployee) : true)
  );

  const handlePayClick = (emp) => {
    setPayRow(emp);
    setRows([
      { pay_amount: "", payment_to: "", pay_mode: "", upi_check_no: "" },
    ]);
    setRemark("");
    setTotalPaid(0);
    setRemaining(emp.remaining);
    setOpenAdd(true);
  };

  const handleCloseAdd = () => setOpenAdd(false);

  const handleRowChange = (index, e) => {
    const { name, value } = e.target;
    const newRows = [...rows];
    newRows[index][name] = value;
    setRows(newRows);

    const total = newRows.reduce(
      (acc, r) => acc + Number(r.pay_amount || 0),
      0
    );
    setTotalPaid(total);
    setRemaining(payRow.remaining - total);
  };

  const handleAddRow = () =>
    setRows([
      ...rows,
      { pay_amount: "", payment_to: "", pay_mode: "", upi_check_no: "" },
    ]);
  const handleDeleteRow = (index) => {
    const newRows = rows.filter((_, i) => i !== index);
    setRows(newRows);
    const total = newRows.reduce(
      (acc, r) => acc + Number(r.pay_amount || 0),
      0
    );
    setTotalPaid(total);
    setRemaining(payRow.remaining - total);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (payRow) {
      payRow.remaining = remaining >= 0 ? remaining : 0;
      alert(
        `${payRow.name} has been paid ₹${totalPaid}!\nRemaining: ₹${payRow.remaining}\nRemark: ${remark}`
      );
    }
    setOpenAdd(false);
  };

  return (
    <Container maxWidth="md" style={{ marginTop: 120, marginBottom: 120 }}>
      <Typography variant="h4" gutterBottom>
        💰 Employee Payments
      </Typography>

      {/* Filters */}
      <FormControl fullWidth style={{ marginBottom: 20 }}>
        <InputLabel>Project</InputLabel>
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

      <FormControl fullWidth style={{ marginBottom: 20 }}>
        <InputLabel>Employee</InputLabel>
        <Select
          value={selectedEmployee}
          onChange={(e) => setSelectedEmployee(e.target.value)}
        >
          <MenuItem value="">All Employees</MenuItem>
          {employees.map((emp) => (
            <MenuItem key={emp.id} value={emp.id}>
              {emp.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Payment Table */}
      <Paper sx={{ overflowX: "auto" }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Project</TableCell>
              <TableCell>Total Earned</TableCell>
              <TableCell>Remaining Amount</TableCell>
              <TableCell
                sx={{
                  position: "sticky",
                  right: 0,
                  backgroundColor: "#f0f0f0", // light blue
                  zIndex: 2, // thoda zIndex jyada rakhna header ke liye
                }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredEmployees.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>{emp.name}</TableCell>
                <TableCell>
                  {projects.find((p) => p.id === emp.projectId)?.name}
                </TableCell>
                <TableCell>₹{emp.totalEarned}</TableCell>
                <TableCell>₹{emp.remaining}</TableCell>
                <TableCell 
                 sx={{
                      width: { xs: 80, sm: 120 }, // mobile (xs) me 80px, normal me 120px
                      minWidth: 50,
                      textAlign: "center",
                      position: "sticky",
                      right: 0,
                      backgroundColor: "#f0f0f0",
                      zIndex: 2,
                    }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="small"
                    onClick={() => handlePayClick(emp)}
                    
                  >
                    Pay
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Dialog open={openAdd} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          {/* Stylish Title */}
          <DialogTitle
            sx={{
              background: "linear-gradient(90deg, #0a0f2c, #1e2a78)",
              color: "#fff",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            💳 Pay {payRow?.name}
          </DialogTitle>

          {/* Dialog Content */}
          <DialogContent
            dividers
            sx={{
              maxHeight: "65vh",
              overflowY: "auto",
              backgroundColor: "#f9fbff",
            }}
          >
            <Grid container spacing={2}>
              {rows.map((row, idx) => (
                <Grid item xs={12} key={idx}>
                  <Paper
                    elevation={3}
                    sx={{
                      p: 2,
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 2,
                      borderRadius: 3,
                      background: "#fff",
                    }}
                  >
                    <TextField
                      label="Pay Amount"
                      type="number"
                      name="pay_amount"
                      value={row.pay_amount}
                      onChange={(e) => handleRowChange(idx, e)}
                      sx={{ flex: "1 1 150px" }}
                    />
                    <TextField
                      label="Payment To"
                      name="payment_to"
                      value={row.payment_to}
                      onChange={(e) => handleRowChange(idx, e)}
                      sx={{ flex: "1 1 150px" }}
                    />
                    <TextField
                      label="Payment Mode"
                      name="pay_mode"
                      value={row.pay_mode}
                      onChange={(e) => handleRowChange(idx, e)}
                      sx={{ flex: "1 1 150px" }}
                    />
                    <TextField
                      label="UPI/Cheque No"
                      name="upi_check_no"
                      value={row.upi_check_no}
                      onChange={(e) => handleRowChange(idx, e)}
                      sx={{ flex: "1 1 150px" }}
                    />
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteRow(idx)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Paper>
                </Grid>
              ))}

              {/* Add Row Button */}
              <Grid item xs={12} display="flex" justifyContent="center">
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={handleAddRow}
                >
                  Add Payment Row
                </Button>
              </Grid>

              {/* Summary Section */}
              <Grid item xs={12}>
                <Paper
                  elevation={2}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    background: "linear-gradient(135deg,#e3f2fd,#f2f7ff)",
                  }}
                >
                  <Grid container spacing={2} alignItems="stretch">
                    {/* Remark */}
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Remark"
                        multiline
                        rows={3}
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                      />
                    </Grid>

                    {/* Stats */}
                    <Grid item xs={12} md={6}>
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={4}>
                          <Paper
                            sx={{ p: 2, textAlign: "center" }}
                            elevation={1}
                          >
                            <Typography
                              variant="subtitle2"
                              color="text.secondary"
                            >
                              💰 Total Earned
                            </Typography>
                            <Typography variant="h6" fontWeight="bold">
                              ₹{payRow?.totalEarned}
                            </Typography>
                          </Paper>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <Paper
                            sx={{ p: 2, textAlign: "center" }}
                            elevation={1}
                          >
                            <Typography
                              variant="subtitle2"
                              color="text.secondary"
                            >
                              ⏳ Remaining
                            </Typography>
                            <Typography
                              variant="h6"
                              fontWeight="bold"
                              color={remaining < 0 ? "error" : "primary"}
                            >
                              ₹{remaining}
                            </Typography>
                          </Paper>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <Paper
                            sx={{ p: 2, textAlign: "center" }}
                            elevation={1}
                          >
                            <Typography
                              variant="subtitle2"
                              color="text.secondary"
                            >
                              💵 Total Paid
                            </Typography>
                            <Typography
                              variant="h6"
                              fontWeight="bold"
                              color="success.main"
                            >
                              ₹{totalPaid}
                            </Typography>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            </Grid>
          </DialogContent>

          {/* Actions */}
          <DialogActions
            sx={{
              position: "sticky",
              bottom: 0,
              backgroundColor: "#fff",
              borderTop: "1px solid #ddd",
              py: 1.5,
              px: 2,
              boxShadow: "0 -2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <Button onClick={handleCloseAdd} color="error" variant="outlined">
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary">
              Confirm Payment
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default EmployeePayment;
