import React, { useState } from "react";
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
  TextField,
  Button,
  Box,
} from "@mui/material";
import { Edit, Delete, Print, Visibility } from "@mui/icons-material";

const dummyPayments = [
  {
    id: 1,
    project: "Highway Construction",
    employee: "Ramesh",
    paymentDate: "2025-09-20",
    totalEarned: 20000,
    paidAmount: 15000,
    remainingAmount: 5000,
    remark: "Partial Payment",
  },
  {
    id: 2,
    project: "Bridge Project",
    employee: "Anil",
    paymentDate: "2025-09-21",
    totalEarned: 15000,
    paidAmount: 12000,
    remainingAmount: 3000,
    remark: "Paid in advance",
  },
];

const PaymentRecord = () => {
  const [records, setRecords] = useState(dummyPayments);
  const [open, setOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [isViewMode, setIsViewMode] = useState(false);
  const [form, setForm] = useState({
    project: "",
    employee: "",
    paymentDate: "",
    totalEarned: "",
    paidAmount: "",
    remainingAmount: "",
    remark: "",
  });

  const handleOpen = (record = null, viewMode = false) => {
    if (record) {
      setEditRecord(record.id);
      setForm(record);
    } else {
      setEditRecord(null);
      setForm({
        project: "",
        employee: "",
        paymentDate: "",
        totalEarned: "",
        paidAmount: "",
        remainingAmount: "",
        remark: "",
      });
    }
    setIsViewMode(viewMode);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditRecord(null);
    setIsViewMode(false);
    setForm({
      project: "",
      employee: "",
      paymentDate: "",
      totalEarned: "",
      paidAmount: "",
      remainingAmount: "",
      remark: "",
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!form.project || !form.employee || !form.paymentDate) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    if (editRecord) {
      setRecords(
        records.map((r) =>
          r.id === editRecord ? { ...form, id: editRecord } : r
        )
      );
    } else {
      setRecords([...records, { ...form, id: Date.now() }]);
    }
    handleClose();
  };

  const handleDelete = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const handlePrint = (record, index) => {
    const printContent = `
      <html>
        <head>
          <title>Payment Record</title>
          <style>
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #000; padding: 8px; text-align: center; }
            th { background-color: #f2f2f2; }
            h2 { text-align: center; }
          </style>
        </head>
        <body>
          <h2>💰 Payment Record</h2>
          <table>
            <thead>
              <tr>
                <th>Serial No</th>
                <th>Project</th>
                <th>Employee</th>
                <th>Payment Date</th>
                <th>Total Earned</th>
                <th>Paid Amount</th>
                <th>Remaining Amount</th>
                <th>Remark</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${index + 1}</td>
                <td>${record.project}</td>
                <td>${record.employee}</td>
                <td>${record.paymentDate || "-"}</td>
                <td>₹${record.totalEarned || 0}</td>
                <td>₹${record.paidAmount || 0}</td>
                <td>₹${record.remainingAmount || 0}</td>
                <td>${record.remark || "-"}</td>
              </tr>
            </tbody>
          </table>
        </body>
      </html>
    `;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 12, mb: 12 }} style={{marginTop:120 , marginBottom:120}}>
      <Typography variant="h4" gutterBottom>
        💰 Payment Records
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ maxHeight: "70vh", overflow: "auto" }}
      >
        <Box sx={{ minWidth: 950 }}>
          <Table
            stickyHeader
            size="small"
            sx={{ "& th, & td": { textAlign: "center" } }}
          >
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>Serial No.</b>
                </TableCell>
                <TableCell>
                  <b>Project</b>
                </TableCell>
                <TableCell>
                  <b>Employee</b>
                </TableCell>
                <TableCell>
                  <b>Payment Date</b>
                </TableCell>
                <TableCell>
                  <b>Total Earned</b>
                </TableCell>
                <TableCell>
                  <b>Paid Amount</b>
                </TableCell>
                <TableCell>
                  <b>Remaining Amount</b>
                </TableCell>
                <TableCell>
                  <b>Remark</b>
                </TableCell>
                <TableCell
                  sx={{
                    position: "sticky",
                    right: 0,
                    backgroundColor: "#f0f0f0", // light blue
                    zIndex: 2, // thoda zIndex jyada rakhna header ke liye
                  }}
                >
                  <b>Action</b>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {records.map((rec, index) => (
                <TableRow
                  key={rec.id}
                  sx={{ backgroundColor: index % 2 === 0 ? "#fafafa" : "#fff" }}
                >
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{rec.project}</TableCell>
                  <TableCell>{rec.employee}</TableCell>
                  <TableCell>{rec.paymentDate}</TableCell>
                  <TableCell>₹{rec.totalEarned}</TableCell>
                  <TableCell>₹{rec.paidAmount}</TableCell>
                  <TableCell>₹{rec.remainingAmount}</TableCell>
                  <TableCell>{rec.remark}</TableCell>
                  <TableCell
                    sx={{
                      width: { xs: 80, sm: 120 }, // mobile (xs) me 80px, normal me 120px
                      minWidth: 50,
                      textAlign: "center",
                      position: "sticky",
                      right: 0,
                      backgroundColor: "#f0f0f0",
                      zIndex: 1,
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={0.5}
                      justifyContent="center"
                    >
                      <IconButton
                        color="primary"
                        size="small"
                        onClick={() => handleOpen(rec, false)}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="info"
                        size="small"
                        onClick={() => handleOpen(rec, true)}
                      >
                        <Visibility fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleDelete(rec.id)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                      <IconButton
                        color="secondary"
                        size="small"
                        onClick={() => handlePrint(rec, index)}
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

      {/* Add/Edit/View Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {isViewMode
            ? "View Payment Record"
            : editRecord
            ? "Edit Payment Record"
            : "Add Payment Record"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {[
              "project",
              "employee",
              "paymentDate",
              "totalEarned",
              "paidAmount",
              "remainingAmount",
              "remark",
            ].map((field) => (
              <TextField
                key={field}
                label={
                  field === "paymentDate"
                    ? "Payment Date"
                    : field.charAt(0).toUpperCase() + field.slice(1)
                }
                name={field}
                type={
                  field.includes("Date")
                    ? "date"
                    : ["totalEarned", "paidAmount", "remainingAmount"].includes(
                        field
                      )
                    ? "number"
                    : "text"
                }
                fullWidth
                InputLabelProps={field.includes("Date") ? { shrink: true } : {}}
                value={form[field]}
                onChange={handleChange}
                disabled={isViewMode}
              />
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
          {!isViewMode && (
            <Button onClick={handleSave} variant="contained" color="primary">
              {editRecord ? "Update" : "Add"}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default PaymentRecord;
